import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActivitiesKey() {
  return ['activities'] as const
}

export function getAdminKey() {
  return ['admin'] as const
}

export function getAlbumsKey() {
  return ['albums'] as const
}

export function getApiKeysKey() {
  return ['api-keys'] as const
}

export function getAssetFilesKey() {
  return ['asset-files'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getClusterGroupsKey() {
  return ['cluster-groups'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDownloadKey() {
  return ['download'] as const
}

export function getDuplicatesKey() {
  return ['duplicates'] as const
}

export function getFacesKey() {
  return ['faces'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getLibrariesKey() {
  return ['libraries'] as const
}

export function getMapKey() {
  return ['map'] as const
}

export function getMemoriesKey() {
  return ['memories'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPartnersKey() {
  return ['partners'] as const
}

export function getPasskeysKey() {
  return ['passkeys'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getPublicKey() {
  return ['public'] as const
}

export function getQueuesKey() {
  return ['queues'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getServerKey() {
  return ['server'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getSharedLinksKey() {
  return ['shared-links'] as const
}

export function getStacksKey() {
  return ['stacks'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getSystemConfigKey() {
  return ['system-config'] as const
}

export function getSystemMetadataKey() {
  return ['system-metadata'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTimelineKey() {
  return ['timeline'] as const
}

export function getTrashKey() {
  return ['trash'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getViewKey() {
  return ['view'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getActivitiesQueryKey(options: Parameters<typeof client.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities', keyArgs] as const
}

export function getActivitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(options: Parameters<typeof client.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesQueryKey>
  >({
    queryKey: getActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActivities<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostActivitiesMutationKey() {
  return ['activities', '/activities', 'POST'] as const
}

export function getPostActivitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.activities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.activities.post>[0]
      options?: Parameters<typeof client.activities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.activities.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.activities.post>[0]
            options?: Parameters<typeof client.activities.post>[1]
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
    const mutationDefaults = getPostActivitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActivitiesStatisticsQueryKey(
  options: Parameters<typeof client.activities.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities/statistics', keyArgs] as const
}

export function getActivitiesStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.activities.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.statistics.get>>['error'], null>,
>(options: Parameters<typeof client.activities.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activities.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivitiesStatisticsQueryKey>
  >({
    queryKey: getActivitiesStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activities.statistics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActivitiesStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.activities.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.statistics.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.activities.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActivitiesStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activities.statistics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActivitiesStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteActivitiesIdMutationKey() {
  return ['activities', '/activities/{id}', 'DELETE'] as const
}

export function getDeleteActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.activities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.activities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.activities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.activities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.activities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.activities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.activities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.activities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.activities>['delete']>[1]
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
    const mutationDefaults = getDeleteActivitiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminAuthUnlinkAllMutationKey() {
  return ['admin', '/admin/auth/unlink-all', 'POST'] as const
}

export function getPostAdminAuthUnlinkAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.auth)['unlink-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.auth)['unlink-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.admin.auth)['unlink-all']['post']>[0]
      options?: Parameters<(typeof client.admin.auth)['unlink-all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminAuthUnlinkAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.auth['unlink-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminAuthUnlinkAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.auth)['unlink-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.auth)['unlink-all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.admin.auth)['unlink-all']['post']>[0]
            options?: Parameters<(typeof client.admin.auth)['unlink-all']['post']>[1]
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
    const mutationDefaults = getPostAdminAuthUnlinkAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminConfigQueryKey() {
  return ['admin', '/admin/config'] as const
}

export function getAdminConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConfigQueryKey>
  >({
    queryKey: getAdminConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminConfig<
  TData = Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminConfigMutationKey() {
  return ['admin', '/admin/config', 'PUT'] as const
}

export function getPutAdminConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.config.put>[0]
      options?: Parameters<typeof client.admin.config.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.config.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.put>[0]
            options?: Parameters<typeof client.admin.config.put>[1]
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
    const mutationDefaults = getPutAdminConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminConfigDefaultsQueryKey() {
  return ['admin', '/admin/config/defaults'] as const
}

export function getAdminConfigDefaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.config.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.defaults.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.config.defaults.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.config.defaults.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConfigDefaultsQueryKey>
  >({
    queryKey: getAdminConfigDefaultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.config.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminConfigDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.config.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.defaults.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.defaults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminConfigDefaultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.config.defaults.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminConfigDefaultsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminConfigStorageTemplateQueryKey() {
  return ['admin', '/admin/config/storage-template'] as const
}

export function getAdminConfigStorageTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin.config)['storage-template']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConfigStorageTemplateQueryKey>
  >({
    queryKey: getAdminConfigStorageTemplateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.config['storage-template'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminConfigStorageTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminConfigStorageTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.config)['storage-template']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminConfigStorageTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminConfigStorageTemplatePreviewMutationKey() {
  return ['admin', '/admin/config/storage-template/preview', 'POST'] as const
}

export function getPostAdminConfigStorageTemplatePreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.config)['storage-template']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.config)['storage-template']['preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin.config)['storage-template']['preview']['post']>[0]
      options?: Parameters<(typeof client.admin.config)['storage-template']['preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConfigStorageTemplatePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config['storage-template'].preview.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminConfigStorageTemplatePreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.config)['storage-template']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.admin.config)['storage-template']['preview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin.config)['storage-template']['preview']['post']>[0]
            options?: Parameters<
              (typeof client.admin.config)['storage-template']['preview']['post']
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
    const mutationDefaults = getPostAdminConfigStorageTemplatePreviewMutationOptions<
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

export function getAdminDatabaseBackupsQueryKey() {
  return ['admin', '/admin/database-backups'] as const
}

export function getAdminDatabaseBackupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['database-backups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDatabaseBackupsQueryKey>
  >({
    queryKey: getAdminDatabaseBackupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['database-backups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminDatabaseBackups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminDatabaseBackupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['database-backups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminDatabaseBackupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAdminDatabaseBackupsMutationKey() {
  return ['admin', '/admin/database-backups', 'DELETE'] as const
}

export function getDeleteAdminDatabaseBackupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['database-backups']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['database-backups']['delete']>[0]
      options?: Parameters<(typeof client.admin)['database-backups']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminDatabaseBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['database-backups'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminDatabaseBackups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['database-backups']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin)['database-backups']['delete']>[0]
            options?: Parameters<(typeof client.admin)['database-backups']['delete']>[1]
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
    const mutationDefaults = getDeleteAdminDatabaseBackupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminDatabaseBackupsStartRestoreMutationKey() {
  return ['admin', '/admin/database-backups/start-restore', 'POST'] as const
}

export function getPostAdminDatabaseBackupsStartRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin)['database-backups']['start-restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['database-backups']['start-restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.admin)['database-backups']['start-restore']['post']>[0]
      options?: Parameters<(typeof client.admin)['database-backups']['start-restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDatabaseBackupsStartRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['database-backups']['start-restore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminDatabaseBackupsStartRestore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin)['database-backups']['start-restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['database-backups']['start-restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.admin)['database-backups']['start-restore']['post']>[0]
            options?: Parameters<
              (typeof client.admin)['database-backups']['start-restore']['post']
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
    const mutationDefaults = getPostAdminDatabaseBackupsStartRestoreMutationOptions<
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

export function getPostAdminDatabaseBackupsUploadMutationKey() {
  return ['admin', '/admin/database-backups/upload', 'POST'] as const
}

export function getPostAdminDatabaseBackupsUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['database-backups']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['database-backups']['upload']['post']>[0]
      options?: Parameters<(typeof client.admin)['database-backups']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDatabaseBackupsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['database-backups'].upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminDatabaseBackupsUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['database-backups']['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin)['database-backups']['upload']['post']>[0]
            options?: Parameters<(typeof client.admin)['database-backups']['upload']['post']>[1]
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
    const mutationDefaults = getPostAdminDatabaseBackupsUploadMutationOptions<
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

export function getAdminDatabaseBackupsFilenameQueryKey(
  params: Parameters<(typeof client.admin)['database-backups']>[0],
) {
  return ['admin', '/admin/database-backups/{filename}', params] as const
}

export function getAdminDatabaseBackupsFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['database-backups']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['database-backups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminDatabaseBackupsFilenameQueryKey>
  >({
    queryKey: getAdminDatabaseBackupsFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['database-backups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminDatabaseBackupsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['database-backups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminDatabaseBackupsFilenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['database-backups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminDatabaseBackupsFilenameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminIntegrityReportQueryKey(
  options: Parameters<typeof client.admin.integrity.report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/integrity/report', keyArgs] as const
}

export function getAdminIntegrityReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.integrity.report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.integrity.report.get>>['error'], null>,
>(options: Parameters<typeof client.admin.integrity.report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.integrity.report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIntegrityReportQueryKey>
  >({
    queryKey: getAdminIntegrityReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.integrity.report.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIntegrityReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.integrity.report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.integrity.report.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.integrity.report.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIntegrityReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.integrity.report.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdminIntegrityReportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAdminIntegrityReportIdMutationKey() {
  return ['admin', '/admin/integrity/report/{id}', 'DELETE'] as const
}

export function getDeleteAdminIntegrityReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.integrity.report>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.integrity.report>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.integrity.report>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminIntegrityReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.integrity.report(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminIntegrityReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.integrity.report>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.integrity.report>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.integrity.report>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminIntegrityReportIdMutationOptions<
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

export function getAdminIntegrityReportIdFileQueryKey(
  params: Parameters<typeof client.admin.integrity.report>[0],
) {
  return ['admin', '/admin/integrity/report/{id}/file', params] as const
}

export function getAdminIntegrityReportIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.integrity.report>[0],
  options?: Parameters<ReturnType<typeof client.admin.integrity.report>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIntegrityReportIdFileQueryKey>
  >({
    queryKey: getAdminIntegrityReportIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.integrity
        .report(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIntegrityReportIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.integrity.report>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIntegrityReportIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.integrity.report>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminIntegrityReportIdFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminIntegrityReportTypeCsvQueryKey(
  params: Parameters<typeof client.admin.integrity.report>[0],
) {
  return ['admin', '/admin/integrity/report/{type}/csv', params] as const
}

export function getAdminIntegrityReportTypeCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.integrity.report>[0],
  options?: Parameters<ReturnType<typeof client.admin.integrity.report>['csv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIntegrityReportTypeCsvQueryKey>
  >({
    queryKey: getAdminIntegrityReportTypeCsvQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.integrity
        .report(params)
        .csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIntegrityReportTypeCsv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.integrity.report>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIntegrityReportTypeCsvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.integrity.report>['csv']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminIntegrityReportTypeCsvQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminIntegritySummaryQueryKey() {
  return ['admin', '/admin/integrity/summary'] as const
}

export function getAdminIntegritySummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.integrity.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.integrity.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminIntegritySummaryQueryKey>
  >({
    queryKey: getAdminIntegritySummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.integrity.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminIntegritySummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.integrity.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminIntegritySummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.integrity.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminIntegritySummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminMaintenanceMutationKey() {
  return ['admin', '/admin/maintenance', 'POST'] as const
}

export function getPostAdminMaintenanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.maintenance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.maintenance.post>[0]
      options?: Parameters<typeof client.admin.maintenance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.maintenance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.maintenance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.maintenance.post>[0]
            options?: Parameters<typeof client.admin.maintenance.post>[1]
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
    const mutationDefaults = getPostAdminMaintenanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminMaintenanceDetectInstallQueryKey() {
  return ['admin', '/admin/maintenance/detect-install'] as const
}

export function getAdminMaintenanceDetectInstallQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin.maintenance)['detect-install']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminMaintenanceDetectInstallQueryKey>
  >({
    queryKey: getAdminMaintenanceDetectInstallQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.maintenance['detect-install'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminMaintenanceDetectInstall<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminMaintenanceDetectInstallQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.maintenance)['detect-install']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminMaintenanceDetectInstallQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAdminMaintenanceLoginMutationKey() {
  return ['admin', '/admin/maintenance/login', 'POST'] as const
}

export function getPostAdminMaintenanceLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.maintenance.login.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admin.maintenance.login.post>[0]
      options?: Parameters<typeof client.admin.maintenance.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMaintenanceLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.maintenance.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminMaintenanceLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.maintenance.login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.maintenance.login.post>[0]
            options?: Parameters<typeof client.admin.maintenance.login.post>[1]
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
    const mutationDefaults = getPostAdminMaintenanceLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminMaintenanceStatusQueryKey() {
  return ['admin', '/admin/maintenance/status'] as const
}

export function getAdminMaintenanceStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.status.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.maintenance.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminMaintenanceStatusQueryKey>
  >({
    queryKey: getAdminMaintenanceStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.maintenance.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminMaintenanceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminMaintenanceStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.maintenance.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminMaintenanceStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminNotificationsMutationKey() {
  return ['admin', '/admin/notifications', 'POST'] as const
}

export function getPostAdminNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.notifications.post>[0]
      options?: Parameters<typeof client.admin.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.notifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.notifications.post>[0]
            options?: Parameters<typeof client.admin.notifications.post>[1]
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
    const mutationDefaults = getPostAdminNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminNotificationsTemplatesNameMutationKey() {
  return ['admin', '/admin/notifications/templates/{name}', 'POST'] as const
}

export function getPostAdminNotificationsTemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications.templates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.notifications.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.notifications.templates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.notifications.templates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.notifications.templates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNotificationsTemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.notifications.templates(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminNotificationsTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications.templates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.notifications.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.notifications.templates>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.notifications.templates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.notifications.templates>['post']>[1]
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
    const mutationDefaults = getPostAdminNotificationsTemplatesNameMutationOptions<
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

export function getPostAdminNotificationsTemplatesNamePreviewMutationKey() {
  return ['admin', '/admin/notifications/templates/{name}/preview', 'POST'] as const
}

export function getPostAdminNotificationsTemplatesNamePreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.notifications.templates>['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.notifications.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.notifications.templates>['preview']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.admin.notifications.templates>['preview']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.notifications.templates>['preview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNotificationsTemplatesNamePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.notifications
        .templates(params)
        .preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminNotificationsTemplatesNamePreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.notifications.templates>['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.notifications.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.notifications.templates>['preview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.admin.notifications.templates>['preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.notifications.templates>['preview']['post']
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
    const mutationDefaults = getPostAdminNotificationsTemplatesNamePreviewMutationOptions<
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

export function getPostAdminNotificationsTestEmailMutationKey() {
  return ['admin', '/admin/notifications/test-email', 'POST'] as const
}

export function getPostAdminNotificationsTestEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.notifications)['test-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.notifications)['test-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin.notifications)['test-email']['post']>[0]
      options?: Parameters<(typeof client.admin.notifications)['test-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNotificationsTestEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.notifications['test-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminNotificationsTestEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.notifications)['test-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.notifications)['test-email']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin.notifications)['test-email']['post']>[0]
            options?: Parameters<(typeof client.admin.notifications)['test-email']['post']>[1]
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
    const mutationDefaults = getPostAdminNotificationsTestEmailMutationOptions<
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

export function getAdminUsersQueryKey(options?: Parameters<typeof client.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users', keyArgs] as const
}

export function getAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersQueryKey>
  >({
    queryKey: getAdminUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminUsersMutationKey() {
  return ['admin', '/admin/users', 'POST'] as const
}

export function getPostAdminUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.users.post>[0]
      options?: Parameters<typeof client.admin.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.users.post>[0]
            options?: Parameters<typeof client.admin.users.post>[1]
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
    const mutationDefaults = getPostAdminUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminUsersIdQueryKey(params: Parameters<typeof client.admin.users>[0]) {
  return ['admin', '/admin/users/{id}', params] as const
}

export function getAdminUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdQueryKey>
  >({
    queryKey: getAdminUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminUsersIdMutationKey() {
  return ['admin', '/admin/users/{id}', 'PUT'] as const
}

export function getPutAdminUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['put']>[1]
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
    const mutationDefaults = getPutAdminUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminUsersIdMutationKey() {
  return ['admin', '/admin/users/{id}', 'DELETE'] as const
}

export function getDeleteAdminUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminUsersIdCalendarHeatmapQueryKey(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/{id}/calendar-heatmap', params, keyArgs] as const
}

export function getAdminUsersIdCalendarHeatmapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdCalendarHeatmapQueryKey>
  >({
    queryKey: getAdminUsersIdCalendarHeatmapQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        ['calendar-heatmap'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersIdCalendarHeatmap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersIdCalendarHeatmapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminUsersIdCalendarHeatmapQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminUsersIdPreferencesQueryKey(
  params: Parameters<typeof client.admin.users>[0],
) {
  return ['admin', '/admin/users/{id}/preferences', params] as const
}

export function getAdminUsersIdPreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['preferences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdPreferencesQueryKey>
  >({
    queryKey: getAdminUsersIdPreferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersIdPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersIdPreferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['preferences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminUsersIdPreferencesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminUsersIdPreferencesMutationKey() {
  return ['admin', '/admin/users/{id}/preferences', 'PUT'] as const
}

export function getPutAdminUsersIdPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['preferences']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['preferences']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminUsersIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.users>['preferences']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['preferences']['put']>[1]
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
    const mutationDefaults = getPutAdminUsersIdPreferencesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminUsersIdRestoreMutationKey() {
  return ['admin', '/admin/users/{id}/restore', 'POST'] as const
}

export function getPostAdminUsersIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminUsersIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.users>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['restore']['post']>[1]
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
    const mutationDefaults = getPostAdminUsersIdRestoreMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminUsersIdSessionsQueryKey(params: Parameters<typeof client.admin.users>[0]) {
  return ['admin', '/admin/users/{id}/sessions', params] as const
}

export function getAdminUsersIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdSessionsQueryKey>
  >({
    queryKey: getAdminUsersIdSessionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersIdSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminUsersIdSessionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdminUsersIdStatisticsQueryKey(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/{id}/statistics', params, keyArgs] as const
}

export function getAdminUsersIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdStatisticsQueryKey>
  >({
    queryKey: getAdminUsersIdStatisticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminUsersIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlbumsQueryKey(options?: Parameters<typeof client.albums.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['albums', '/albums', keyArgs] as const
}

export function getAlbumsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.albums.get>>['error'], null>,
>(options?: Parameters<typeof client.albums.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlbumsQueryKey>
  >({
    queryKey: getAlbumsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.albums.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlbums<
  TData = Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.albums.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAlbumsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.albums.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlbumsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAlbumsMutationKey() {
  return ['albums', '/albums', 'POST'] as const
}

export function getPostAlbumsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.albums.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.albums.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.albums.post>[0]
      options?: Parameters<typeof client.albums.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlbumsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAlbums<
  TError = Exclude<Awaited<ReturnType<typeof client.albums.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.albums.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.albums.post>[0]
            options?: Parameters<typeof client.albums.post>[1]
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
    const mutationDefaults = getPostAlbumsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAlbumsAssetsMutationKey() {
  return ['albums', '/albums/assets', 'PUT'] as const
}

export function getPutAlbumsAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.albums.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.albums.assets.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.albums.assets.put>[0]
      options?: Parameters<typeof client.albums.assets.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAlbumsAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums.assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAlbumsAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.albums.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.albums.assets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.albums.assets.put>[0]
            options?: Parameters<typeof client.albums.assets.put>[1]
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
    const mutationDefaults = getPutAlbumsAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAlbumsStatisticsQueryKey() {
  return ['albums', '/albums/statistics'] as const
}

export function getAlbumsStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.albums.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.albums.statistics.get>>['error'], null>,
>(options?: Parameters<typeof client.albums.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.albums.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlbumsStatisticsQueryKey>
  >({
    queryKey: getAlbumsStatisticsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.albums.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlbumsStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.albums.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.albums.statistics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.albums.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlbumsStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.albums.statistics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlbumsStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlbumsIdQueryKey(
  params: Parameters<typeof client.albums>[0],
  options?: Parameters<ReturnType<typeof client.albums>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['albums', '/albums/{id}', params, keyArgs] as const
}

export function getAlbumsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.albums>[0],
  options?: Parameters<ReturnType<typeof client.albums>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlbumsIdQueryKey>
  >({
    queryKey: getAlbumsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .albums(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlbumsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlbumsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.albums>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlbumsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAlbumsIdMutationKey() {
  return ['albums', '/albums/{id}', 'DELETE'] as const
}

export function getDeleteAlbumsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.albums>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.albums>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.albums>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAlbumsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAlbumsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.albums>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.albums>['delete']>[1]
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
    const mutationDefaults = getDeleteAlbumsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAlbumsIdMutationKey() {
  return ['albums', '/albums/{id}', 'PATCH'] as const
}

export function getPatchAlbumsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.albums>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.albums>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.albums>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAlbumsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAlbumsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.albums>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.albums>['patch']>[1]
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
    const mutationDefaults = getPatchAlbumsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAlbumsIdAssetsMutationKey() {
  return ['albums', '/albums/{id}/assets', 'PUT'] as const
}

export function getPutAlbumsIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.albums>['assets']['put']>[0]
      options?: Parameters<ReturnType<typeof client.albums>['assets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAlbumsIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAlbumsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.albums>['assets']['put']>[0]
            options?: Parameters<ReturnType<typeof client.albums>['assets']['put']>[1]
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
    const mutationDefaults = getPutAlbumsIdAssetsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAlbumsIdAssetsMutationKey() {
  return ['albums', '/albums/{id}/assets', 'DELETE'] as const
}

export function getDeleteAlbumsIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.albums>['assets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.albums>['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAlbumsIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAlbumsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.albums>['assets']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.albums>['assets']['delete']>[1]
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
    const mutationDefaults = getDeleteAlbumsIdAssetsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAlbumsIdMapMarkersQueryKey(
  params: Parameters<typeof client.albums>[0],
  options?: Parameters<ReturnType<typeof client.albums>['map-markers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['albums', '/albums/{id}/map-markers', params, keyArgs] as const
}

export function getAlbumsIdMapMarkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.albums>[0],
  options?: Parameters<ReturnType<typeof client.albums>['map-markers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlbumsIdMapMarkersQueryKey>
  >({
    queryKey: getAlbumsIdMapMarkersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .albums(params)
        ['map-markers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlbumsIdMapMarkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlbumsIdMapMarkersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.albums>['map-markers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlbumsIdMapMarkersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAlbumsIdUserUserIdMutationKey() {
  return ['albums', '/albums/{id}/user/{userId}', 'PUT'] as const
}

export function getPutAlbumsIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.albums>[0],
  params2: Parameters<ReturnType<typeof client.albums>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAlbumsIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).user(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAlbumsIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  params2: () => Parameters<ReturnType<typeof client.albums>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['put']>[1]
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
    const mutationDefaults = getPutAlbumsIdUserUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAlbumsIdUserUserIdMutationKey() {
  return ['albums', '/albums/{id}/user/{userId}', 'DELETE'] as const
}

export function getDeleteAlbumsIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.albums>[0],
  params2: Parameters<ReturnType<typeof client.albums>['user']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAlbumsIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).user(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAlbumsIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  params2: () => Parameters<ReturnType<typeof client.albums>['user']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>[1]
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
    const mutationDefaults = getDeleteAlbumsIdUserUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutAlbumsIdUsersMutationKey() {
  return ['albums', '/albums/{id}/users', 'PUT'] as const
}

export function getPutAlbumsIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.albums>['users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.albums>['users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.albums>['users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAlbumsIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.albums(params).users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAlbumsIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.albums>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.albums>['users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.albums>['users']['put']>[1]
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
    const mutationDefaults = getPutAlbumsIdUsersMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiKeysQueryKey() {
  return ['api-keys', '/api-keys'] as const
}

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiKeysMutationKey() {
  return ['api-keys', '/api-keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['api-keys']['post']>[0]
      options?: Parameters<(typeof client)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['api-keys']['post']>[0]
            options?: Parameters<(typeof client)['api-keys']['post']>[1]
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
    const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiKeysMeQueryKey() {
  return ['api-keys', '/api-keys/me'] as const
}

export function getApiKeysMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-keys']['me']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysMeQueryKey>
  >({
    queryKey: getApiKeysMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'].me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeysMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeysMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['me']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeysMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiKeysIdQueryKey(params: Parameters<(typeof client)['api-keys']>[0]) {
  return ['api-keys', '/api-keys/{id}', params] as const
}

export function getApiKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysIdQueryKey>
  >({
    queryKey: getApiKeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['api-keys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiKeysIdMutationKey() {
  return ['api-keys', '/api-keys/{id}', 'PUT'] as const
}

export function getPutApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['api-keys']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['api-keys']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['put']>[1]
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
    const mutationDefaults = getPutApiKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiKeysIdMutationKey() {
  return ['api-keys', '/api-keys/{id}', 'DELETE'] as const
}

export function getDeleteApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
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
    const mutationDefaults = getDeleteApiKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiKeysIdRotateMutationKey() {
  return ['api-keys', '/api-keys/{id}/rotate', 'POST'] as const
}

export function getPostApiKeysIdRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-keys']>['rotate']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysIdRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](params).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeysIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['rotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['api-keys']>['rotate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['rotate']['post']>[1]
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
    const mutationDefaults = getPostApiKeysIdRotateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetFilesQueryKey(
  options: Parameters<(typeof client)['asset-files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset-files', '/asset-files', keyArgs] as const
}

export function getAssetFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['asset-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-files']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['asset-files']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['asset-files']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetFilesQueryKey>
  >({
    queryKey: getAssetFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['asset-files'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssetFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['asset-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-files']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['asset-files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['asset-files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAssetFilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAssetFilesIdQueryKey(params: Parameters<(typeof client)['asset-files']>[0]) {
  return ['asset-files', '/asset-files/{id}', params] as const
}

export function getAssetFilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-files']>[0],
  options?: Parameters<ReturnType<(typeof client)['asset-files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetFilesIdQueryKey>
  >({
    queryKey: getAssetFilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['asset-files'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssetFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['asset-files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetFilesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetFilesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAssetFilesIdMutationKey() {
  return ['asset-files', '/asset-files/{id}', 'DELETE'] as const
}

export function getDeleteAssetFilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['asset-files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['asset-files']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['asset-files']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['asset-files'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssetFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['asset-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['asset-files']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['asset-files']>['delete']>[1]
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
    const mutationDefaults = getDeleteAssetFilesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetFilesIdDownloadQueryKey(
  params: Parameters<(typeof client)['asset-files']>[0],
) {
  return ['asset-files', '/asset-files/{id}/download', params] as const
}

export function getAssetFilesIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['asset-files']>[0],
  options?: Parameters<ReturnType<(typeof client)['asset-files']>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetFilesIdDownloadQueryKey>
  >({
    queryKey: getAssetFilesIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['asset-files'](params).download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssetFilesIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['asset-files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetFilesIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-files']>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetFilesIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAssetsMutationKey() {
  return ['assets', '/assets', 'PUT'] as const
}

export function getPutAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.put>[0]
      options?: Parameters<typeof client.assets.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.put>[0]
            options?: Parameters<typeof client.assets.put>[1]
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
    const mutationDefaults = getPutAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsMutationKey() {
  return ['assets', '/assets', 'POST'] as const
}

export function getPostAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.post>[0]
      options?: Parameters<typeof client.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.post>[0]
            options?: Parameters<typeof client.assets.post>[1]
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
    const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAssetsMutationKey() {
  return ['assets', '/assets', 'DELETE'] as const
}

export function getDeleteAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.delete>[0]
      options?: Parameters<typeof client.assets.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.delete>[0]
            options?: Parameters<typeof client.assets.delete>[1]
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
    const mutationDefaults = getDeleteAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsBulkUploadCheckMutationKey() {
  return ['assets', '/assets/bulk-upload-check', 'POST'] as const
}

export function getPostAssetsBulkUploadCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets)['bulk-upload-check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assets)['bulk-upload-check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.assets)['bulk-upload-check']['post']>[0]
      options?: Parameters<(typeof client.assets)['bulk-upload-check']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsBulkUploadCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets['bulk-upload-check'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsBulkUploadCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets)['bulk-upload-check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.assets)['bulk-upload-check']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.assets)['bulk-upload-check']['post']>[0]
            options?: Parameters<(typeof client.assets)['bulk-upload-check']['post']>[1]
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
    const mutationDefaults = getPostAssetsBulkUploadCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssetsCopyMutationKey() {
  return ['assets', '/assets/copy', 'PUT'] as const
}

export function getPutAssetsCopyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.copy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.copy.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.copy.put>[0]
      options?: Parameters<typeof client.assets.copy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.copy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssetsCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.copy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.copy.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.copy.put>[0]
            options?: Parameters<typeof client.assets.copy.put>[1]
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
    const mutationDefaults = getPutAssetsCopyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssetsJobsMutationKey() {
  return ['assets', '/assets/jobs', 'POST'] as const
}

export function getPostAssetsJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.jobs.post>[0]
      options?: Parameters<typeof client.assets.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetsJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.jobs.post>[0]
            options?: Parameters<typeof client.assets.jobs.post>[1]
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
    const mutationDefaults = getPostAssetsJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAssetsMetadataMutationKey() {
  return ['assets', '/assets/metadata', 'PUT'] as const
}

export function getPutAssetsMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.metadata.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.metadata.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.metadata.put>[0]
      options?: Parameters<typeof client.assets.metadata.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssetsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.metadata.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.metadata.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.metadata.put>[0]
            options?: Parameters<typeof client.assets.metadata.put>[1]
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
    const mutationDefaults = getPutAssetsMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAssetsMetadataMutationKey() {
  return ['assets', '/assets/metadata', 'DELETE'] as const
}

export function getDeleteAssetsMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.metadata.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.metadata.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.metadata.delete>[0]
      options?: Parameters<typeof client.assets.metadata.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.metadata.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssetsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.metadata.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.metadata.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assets.metadata.delete>[0]
            options?: Parameters<typeof client.assets.metadata.delete>[1]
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
    const mutationDefaults = getDeleteAssetsMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetsStatisticsQueryKey(
  options?: Parameters<typeof client.assets.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/statistics', keyArgs] as const
}

export function getAssetsStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.assets.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.statistics.get>>['error'], null>,
>(options?: Parameters<typeof client.assets.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assets.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsStatisticsQueryKey>
  >({
    queryKey: getAssetsStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.assets.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.statistics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.statistics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAssetsIdQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}', params, keyArgs] as const
}

export function getAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdQueryKey>
  >({
    queryKey: getAssetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAssetsIdMutationKey() {
  return ['assets', '/assets/{id}', 'PUT'] as const
}

export function getPutAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['put']>[1]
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
    const mutationDefaults = getPutAssetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetsIdEditsQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{id}/edits', params] as const
}

export function getAssetsIdEditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['edits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdEditsQueryKey>
  >({
    queryKey: getAssetsIdEditsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .edits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdEditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['edits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdEditsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAssetsIdEditsMutationKey() {
  return ['assets', '/assets/{id}/edits', 'PUT'] as const
}

export function getPutAssetsIdEditsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['edits']['put']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['edits']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsIdEditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).edits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssetsIdEdits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assets>['edits']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['edits']['put']>[1]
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
    const mutationDefaults = getPutAssetsIdEditsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAssetsIdEditsMutationKey() {
  return ['assets', '/assets/{id}/edits', 'DELETE'] as const
}

export function getDeleteAssetsIdEditsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assets>['edits']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['edits']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsIdEditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).edits.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssetsIdEdits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assets>['edits']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['edits']['delete']>[1]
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
    const mutationDefaults = getDeleteAssetsIdEditsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetsIdMetadataQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{id}/metadata', params] as const
}

export function getAssetsIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdMetadataQueryKey>
  >({
    queryKey: getAssetsIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdMetadataQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAssetsIdMetadataMutationKey() {
  return ['assets', '/assets/{id}/metadata', 'PUT'] as const
}

export function getPutAssetsIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['metadata']['put']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['metadata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssetsIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAssetsIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assets>['metadata']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['metadata']['put']>[1]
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
    const mutationDefaults = getPutAssetsIdMetadataMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetsIdMetadataKeyQueryKey(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['metadata']>[0],
) {
  return ['assets', '/assets/{id}/metadata/{key}', params, params2] as const
}

export function getAssetsIdMetadataKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['metadata']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdMetadataKeyQueryKey>
  >({
    queryKey: getAssetsIdMetadataKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdMetadataKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  params2: () => Parameters<ReturnType<typeof client.assets>['metadata']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdMetadataKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsIdMetadataKeyQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAssetsIdMetadataKeyMutationKey() {
  return ['assets', '/assets/{id}/metadata/{key}', 'DELETE'] as const
}

export function getDeleteAssetsIdMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsIdMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).metadata(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssetsIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  params2: () => Parameters<ReturnType<typeof client.assets>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']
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
    const mutationDefaults = getDeleteAssetsIdMetadataKeyMutationOptions<TError, TOnMutateResult>(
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

export function getAssetsIdOcrQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{id}/ocr', params] as const
}

export function getAssetsIdOcrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['ocr']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdOcrQueryKey>
  >({
    queryKey: getAssetsIdOcrQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .ocr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdOcr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdOcrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['ocr']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdOcrQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetsIdOriginalQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['original']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/original', params, keyArgs] as const
}

export function getAssetsIdOriginalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['original']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdOriginalQueryKey>
  >({
    queryKey: getAssetsIdOriginalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .original.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdOriginal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdOriginalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['original']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdOriginalQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetsIdThumbnailQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['thumbnail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/thumbnail', params, keyArgs] as const
}

export function getAssetsIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdThumbnailQueryKey>
  >({
    queryKey: getAssetsIdThumbnailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdThumbnailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['thumbnail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdThumbnailQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetsIdVideoPlaybackQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['video']['playback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/video/playback', params, keyArgs] as const
}

export function getAssetsIdVideoPlaybackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['video']['playback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdVideoPlaybackQueryKey>
  >({
    queryKey: getAssetsIdVideoPlaybackQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .video.playback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdVideoPlayback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdVideoPlaybackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['video']['playback']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsIdVideoPlaybackQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssetsIdVideoStreamMainM3u8QueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/video/stream/main.m3u8', params, keyArgs] as const
}

export function getAssetsIdVideoStreamMainM3u8QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdVideoStreamMainM3u8QueryKey>
  >({
    queryKey: getAssetsIdVideoStreamMainM3u8QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .video.stream['main.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdVideoStreamMainM3u8<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdVideoStreamMainM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsIdVideoStreamMainM3u8QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAssetsIdVideoStreamSessionIdMutationKey() {
  return ['assets', '/assets/{id}/video/stream/{sessionId}', 'DELETE'] as const
}

export function getDeleteAssetsIdVideoStreamSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsIdVideoStreamSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assets(params)
        .video.stream(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssetsIdVideoStreamSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  params2: () => Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']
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
    const mutationDefaults = getDeleteAssetsIdVideoStreamSessionIdMutationOptions<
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

export function getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assets>['video']['stream']>
    >['playlist.m3u8']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assets',
    '/assets/{id}/video/stream/{sessionId}/{variantIndex}/playlist.m3u8',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assets>['video']['stream']>
        >['playlist.m3u8']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assets>['video']['stream']>
        >['playlist.m3u8']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assets>['video']['stream']>
    >['playlist.m3u8']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assets>['video']['stream']>
          >['playlist.m3u8']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey>
  >({
    queryKey: getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .video.stream(params2)(params3)
        ['playlist.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assets>['video']['stream']>
        >['playlist.m3u8']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assets>['video']['stream']>
        >['playlist.m3u8']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  params2: () => Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.assets>['video']['stream']>
                >['playlist.m3u8']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assets>['video']['stream']>
      >['playlist.m3u8']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assets',
    '/assets/{id}/video/stream/{sessionId}/{variantIndex}/{filename}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets>[0],
  params2: Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey>
  >({
    queryKey: getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .video.stream(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsIdVideoStreamSessionIdVariantIndexFilename<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets>[0],
  params2: () => Parameters<ReturnType<typeof client.assets>['video']['stream']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAuthAdminSignUpMutationKey() {
  return ['auth', '/auth/admin-sign-up', 'POST'] as const
}

export function getPostAuthAdminSignUpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['admin-sign-up']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['admin-sign-up']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['admin-sign-up']['post']>[0]
      options?: Parameters<(typeof client.auth)['admin-sign-up']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAdminSignUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['admin-sign-up'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthAdminSignUp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['admin-sign-up']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['admin-sign-up']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth)['admin-sign-up']['post']>[0]
            options?: Parameters<(typeof client.auth)['admin-sign-up']['post']>[1]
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
    const mutationDefaults = getPostAuthAdminSignUpMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthChangePasswordMutationKey() {
  return ['auth', '/auth/change-password', 'POST'] as const
}

export function getPostAuthChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['change-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['change-password']['post']>[0]
      options?: Parameters<(typeof client.auth)['change-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['change-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['change-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth)['change-password']['post']>[0]
            options?: Parameters<(typeof client.auth)['change-password']['post']>[1]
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
    const mutationDefaults = getPostAuthChangePasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthCodeMutationKey() {
  return ['auth', '/auth/code', 'POST'] as const
}

export function getPostAuthCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.code.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.code.post>[0]
      options?: Parameters<typeof client.auth.code.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthCode<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.code.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.code.post>[0]
            options?: Parameters<typeof client.auth.code.post>[1]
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
    const mutationDefaults = getPostAuthCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthExchangeMutationKey() {
  return ['auth', '/auth/exchange', 'POST'] as const
}

export function getPostAuthExchangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.exchange.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.exchange.post>[0]
      options?: Parameters<typeof client.auth.exchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.exchange.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.exchange.post>[0]
            options?: Parameters<typeof client.auth.exchange.post>[1]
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
    const mutationDefaults = getPostAuthExchangeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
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
    const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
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

export function getPutAuthPinCodeMutationKey() {
  return ['auth', '/auth/pin-code', 'PUT'] as const
}

export function getPutAuthPinCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.auth)['pin-code']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['pin-code']['put']>[0]
      options?: Parameters<(typeof client.auth)['pin-code']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthPinCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['pin-code'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAuthPinCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['pin-code']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth)['pin-code']['put']>[0]
            options?: Parameters<(typeof client.auth)['pin-code']['put']>[1]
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
    const mutationDefaults = getPutAuthPinCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthPinCodeMutationKey() {
  return ['auth', '/auth/pin-code', 'POST'] as const
}

export function getPostAuthPinCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.auth)['pin-code']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['pin-code']['post']>[0]
      options?: Parameters<(typeof client.auth)['pin-code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPinCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['pin-code'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthPinCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['pin-code']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth)['pin-code']['post']>[0]
            options?: Parameters<(typeof client.auth)['pin-code']['post']>[1]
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
    const mutationDefaults = getPostAuthPinCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAuthPinCodeMutationKey() {
  return ['auth', '/auth/pin-code', 'DELETE'] as const
}

export function getDeleteAuthPinCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['pin-code']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['pin-code']['delete']>[0]
      options?: Parameters<(typeof client.auth)['pin-code']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthPinCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['pin-code'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthPinCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['pin-code']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth)['pin-code']['delete']>[0]
            options?: Parameters<(typeof client.auth)['pin-code']['delete']>[1]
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
    const mutationDefaults = getDeleteAuthPinCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthSessionLockMutationKey() {
  return ['auth', '/auth/session/lock', 'POST'] as const
}

export function getPostAuthSessionLockMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.lock.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.lock.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.lock.post>[0]
      options?: Parameters<typeof client.auth.session.lock.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthSessionLock<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.lock.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.session.lock.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.session.lock.post>[0]
            options?: Parameters<typeof client.auth.session.lock.post>[1]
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
    const mutationDefaults = getPostAuthSessionLockMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthSessionUnlockMutationKey() {
  return ['auth', '/auth/session/unlock', 'POST'] as const
}

export function getPostAuthSessionUnlockMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.unlock.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.unlock.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.session.unlock.post>[0]
      options?: Parameters<typeof client.auth.session.unlock.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthSessionUnlock<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.unlock.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.session.unlock.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.session.unlock.post>[0]
            options?: Parameters<typeof client.auth.session.unlock.post>[1]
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
    const mutationDefaults = getPostAuthSessionUnlockMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthStatusQueryKey() {
  return ['auth', '/auth/status'] as const
}

export function getAuthStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.status.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthStatusQueryKey>
  >({
    queryKey: getAuthStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthStatus<
  TData = Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAuthValidateTokenMutationKey() {
  return ['auth', '/auth/validateToken', 'POST'] as const
}

export function getPostAuthValidateTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validateToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.validateToken.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.validateToken.post>[0]
      options?: Parameters<typeof client.auth.validateToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthValidateTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.validateToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthValidateToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validateToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.validateToken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.validateToken.post>[0]
            options?: Parameters<typeof client.auth.validateToken.post>[1]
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
    const mutationDefaults = getPostAuthValidateTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClusterGroupsRequestsQueryKey() {
  return ['cluster-groups', '/cluster-groups/requests'] as const
}

export function getClusterGroupsRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cluster-groups']['requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterGroupsRequestsQueryKey>
  >({
    queryKey: getClusterGroupsRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cluster-groups'].requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClusterGroupsRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClusterGroupsRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cluster-groups']['requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClusterGroupsRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteClusterGroupsRequestsIdMutationKey() {
  return ['cluster-groups', '/cluster-groups/requests/{id}', 'DELETE'] as const
}

export function getDeleteClusterGroupsRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cluster-groups']['requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClusterGroupsRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-groups'].requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteClusterGroupsRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cluster-groups']['requests']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['cluster-groups']['requests']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['cluster-groups']['requests']>['delete']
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
    const mutationDefaults = getDeleteClusterGroupsRequestsIdMutationOptions<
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

export function getPostClusterGroupsRequestsIdAcceptMutationKey() {
  return ['cluster-groups', '/cluster-groups/requests/{id}/accept', 'POST'] as const
}

export function getPostClusterGroupsRequestsIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cluster-groups']['requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterGroupsRequestsIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-groups']
        .requests(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClusterGroupsRequestsIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cluster-groups']['requests']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']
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
    const mutationDefaults = getPostClusterGroupsRequestsIdAcceptMutationOptions<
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

export function getPostClusterGroupsIdLeaveMutationKey() {
  return ['cluster-groups', '/cluster-groups/{id}/leave', 'POST'] as const
}

export function getPostClusterGroupsIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cluster-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterGroupsIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-groups'](params).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClusterGroupsIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cluster-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>[1]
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
    const mutationDefaults = getPostClusterGroupsIdLeaveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClusterGroupsIdRegeneratePeopleMutationKey() {
  return ['cluster-groups', '/cluster-groups/{id}/regenerate-people', 'POST'] as const
}

export function getPostClusterGroupsIdRegeneratePeopleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cluster-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterGroupsIdRegeneratePeopleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-groups'](params)['regenerate-people'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostClusterGroupsIdRegeneratePeople<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cluster-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']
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
    const mutationDefaults = getPostClusterGroupsIdRegeneratePeopleMutationOptions<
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

export function getClusterGroupsIdRequestsQueryKey(
  params: Parameters<(typeof client)['cluster-groups']>[0],
) {
  return ['cluster-groups', '/cluster-groups/{id}/requests', params] as const
}

export function getClusterGroupsIdRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['cluster-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterGroupsIdRequestsQueryKey>
  >({
    queryKey: getClusterGroupsIdRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cluster-groups'](params).requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClusterGroupsIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['cluster-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClusterGroupsIdRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClusterGroupsIdRequestsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutClusterGroupsIdRequestsMutationKey() {
  return ['cluster-groups', '/cluster-groups/{id}/requests', 'PUT'] as const
}

export function getPutClusterGroupsIdRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cluster-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClusterGroupsIdRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-groups'](params).requests.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutClusterGroupsIdRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cluster-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['cluster-groups']>['requests']['put']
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
    const mutationDefaults = getPutClusterGroupsIdRequestsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClusterGroupsIdUsersQueryKey(
  params: Parameters<(typeof client)['cluster-groups']>[0],
) {
  return ['cluster-groups', '/cluster-groups/{id}/users', params] as const
}

export function getClusterGroupsIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['cluster-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClusterGroupsIdUsersQueryKey>
  >({
    queryKey: getClusterGroupsIdUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cluster-groups'](params).users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClusterGroupsIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['cluster-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClusterGroupsIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClusterGroupsIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConfigDefaultsQueryKey() {
  return ['config', '/config/defaults'] as const
}

export function getConfigDefaultsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.defaults.get>>['error'], null>,
>(options?: Parameters<typeof client.config.defaults.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigDefaultsQueryKey>
  >({
    queryKey: getConfigDefaultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigDefaults<
  TData = Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.defaults.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigDefaultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.defaults.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigDefaultsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDownloadArchiveMutationKey() {
  return ['download', '/download/archive', 'POST'] as const
}

export function getPostDownloadArchiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.download.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.download.archive.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.download.archive.post>[0]
      options?: Parameters<typeof client.download.archive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDownloadArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.download.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDownloadArchive<
  TError = Exclude<Awaited<ReturnType<typeof client.download.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.download.archive.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.download.archive.post>[0]
            options?: Parameters<typeof client.download.archive.post>[1]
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
    const mutationDefaults = getPostDownloadArchiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDownloadInfoMutationKey() {
  return ['download', '/download/info', 'POST'] as const
}

export function getPostDownloadInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.download.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.download.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.download.info.post>[0]
      options?: Parameters<typeof client.download.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDownloadInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.download.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDownloadInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.download.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.download.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.download.info.post>[0]
            options?: Parameters<typeof client.download.info.post>[1]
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
    const mutationDefaults = getPostDownloadInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDuplicatesQueryKey() {
  return ['duplicates', '/duplicates'] as const
}

export function getDuplicatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.get>>['error'], null>,
>(options?: Parameters<typeof client.duplicates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDuplicatesQueryKey>
  >({
    queryKey: getDuplicatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.duplicates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDuplicates<
  TData = Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDuplicatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.duplicates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDuplicatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDuplicatesMutationKey() {
  return ['duplicates', '/duplicates', 'DELETE'] as const
}

export function getDeleteDuplicatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.duplicates.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.duplicates.delete>[0]
      options?: Parameters<typeof client.duplicates.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDuplicatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.duplicates.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDuplicates<
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.duplicates.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.duplicates.delete>[0]
            options?: Parameters<typeof client.duplicates.delete>[1]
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
    const mutationDefaults = getDeleteDuplicatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDuplicatesResolveMutationKey() {
  return ['duplicates', '/duplicates/resolve', 'POST'] as const
}

export function getPostDuplicatesResolveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.resolve.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.duplicates.resolve.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.duplicates.resolve.post>[0]
      options?: Parameters<typeof client.duplicates.resolve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDuplicatesResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.duplicates.resolve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDuplicatesResolve<
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.resolve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.duplicates.resolve.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.duplicates.resolve.post>[0]
            options?: Parameters<typeof client.duplicates.resolve.post>[1]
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
    const mutationDefaults = getPostDuplicatesResolveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDuplicatesIdMutationKey() {
  return ['duplicates', '/duplicates/{id}', 'DELETE'] as const
}

export function getDeleteDuplicatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.duplicates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.duplicates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.duplicates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.duplicates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.duplicates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDuplicatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.duplicates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDuplicatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.duplicates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.duplicates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.duplicates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.duplicates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.duplicates>['delete']>[1]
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
    const mutationDefaults = getDeleteDuplicatesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFacesQueryKey(options: Parameters<typeof client.faces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['faces', '/faces', keyArgs] as const
}

export function getFacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faces.get>>['error'], null>,
>(options: Parameters<typeof client.faces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacesQueryKey>
  >({
    queryKey: getFacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.faces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFaces<
  TData = Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faces.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.faces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFacesMutationKey() {
  return ['faces', '/faces', 'POST'] as const
}

export function getPostFacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.faces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.faces.post>[0]
      options?: Parameters<typeof client.faces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFaces<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faces.post>[0]
            options?: Parameters<typeof client.faces.post>[1]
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
    const mutationDefaults = getPostFacesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutFacesIdMutationKey() {
  return ['faces', '/faces/{id}', 'PUT'] as const
}

export function getPutFacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.faces>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['put']>[1]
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
    const mutationDefaults = getPutFacesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFacesIdMutationKey() {
  return ['faces', '/faces/{id}', 'DELETE'] as const
}

export function getDeleteFacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['delete']>[1]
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
    const mutationDefaults = getDeleteFacesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getJobsQueryKey() {
  return ['jobs', '/jobs'] as const
}

export function getJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsQueryKey>
  >({
    queryKey: getJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostJobsMutationKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function getPostJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jobs.post>[0]
            options?: Parameters<typeof client.jobs.post>[1]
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
    const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutJobsNameMutationKey() {
  return ['jobs', '/jobs/{name}', 'PUT'] as const
}

export function getPutJobsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutJobsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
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
    const mutationDefaults = getPutJobsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLibrariesQueryKey() {
  return ['libraries', '/libraries'] as const
}

export function getLibrariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.libraries.get>>['error'], null>,
>(options?: Parameters<typeof client.libraries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLibrariesQueryKey>
  >({
    queryKey: getLibrariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.libraries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibraries<
  TData = Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.libraries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLibrariesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.libraries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibrariesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLibrariesMutationKey() {
  return ['libraries', '/libraries', 'POST'] as const
}

export function getPostLibrariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.libraries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.libraries.post>[0]
      options?: Parameters<typeof client.libraries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibrariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libraries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.libraries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.libraries.post>[0]
            options?: Parameters<typeof client.libraries.post>[1]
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
    const mutationDefaults = getPostLibrariesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLibrariesIdQueryKey(params: Parameters<typeof client.libraries>[0]) {
  return ['libraries', '/libraries/{id}', params] as const
}

export function getLibrariesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.libraries>[0],
  options?: Parameters<ReturnType<typeof client.libraries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLibrariesIdQueryKey>
  >({
    queryKey: getLibrariesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .libraries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLibrariesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.libraries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibrariesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.libraries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLibrariesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutLibrariesIdMutationKey() {
  return ['libraries', '/libraries/{id}', 'PUT'] as const
}

export function getPutLibrariesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.libraries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.libraries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.libraries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLibrariesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libraries(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLibrariesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.libraries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.libraries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.libraries>['put']>[1]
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
    const mutationDefaults = getPutLibrariesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLibrariesIdMutationKey() {
  return ['libraries', '/libraries/{id}', 'DELETE'] as const
}

export function getDeleteLibrariesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.libraries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.libraries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.libraries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLibrariesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libraries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.libraries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.libraries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.libraries>['delete']>[1]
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
    const mutationDefaults = getDeleteLibrariesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibrariesIdScanMutationKey() {
  return ['libraries', '/libraries/{id}/scan', 'POST'] as const
}

export function getPostLibrariesIdScanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.libraries>['scan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.libraries>['scan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.libraries>['scan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibrariesIdScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libraries(params).scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibrariesIdScan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.libraries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['scan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.libraries>['scan']['post']>[0]
            options?: Parameters<ReturnType<typeof client.libraries>['scan']['post']>[1]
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
    const mutationDefaults = getPostLibrariesIdScanMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLibrariesIdStatisticsQueryKey(params: Parameters<typeof client.libraries>[0]) {
  return ['libraries', '/libraries/{id}/statistics', params] as const
}

export function getLibrariesIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.libraries>[0],
  options?: Parameters<ReturnType<typeof client.libraries>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLibrariesIdStatisticsQueryKey>
  >({
    queryKey: getLibrariesIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .libraries(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLibrariesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.libraries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibrariesIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.libraries>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLibrariesIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostLibrariesIdValidateMutationKey() {
  return ['libraries', '/libraries/{id}/validate', 'POST'] as const
}

export function getPostLibrariesIdValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.libraries>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.libraries>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.libraries>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibrariesIdValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libraries(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibrariesIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.libraries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['validate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.libraries>['validate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.libraries>['validate']['post']>[1]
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
    const mutationDefaults = getPostLibrariesIdValidateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMapMarkersQueryKey(options?: Parameters<typeof client.map.markers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/markers', keyArgs] as const
}

export function getMapMarkersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.map.markers.get>>['error'], null>,
>(options?: Parameters<typeof client.map.markers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMapMarkersQueryKey>
  >({
    queryKey: getMapMarkersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.map.markers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMapMarkers<
  TData = Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.map.markers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMapMarkersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.map.markers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMapMarkersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMapReverseGeocodeQueryKey(
  options: Parameters<(typeof client.map)['reverse-geocode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/reverse-geocode', keyArgs] as const
}

export function getMapReverseGeocodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.map)['reverse-geocode']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapReverseGeocodeQueryKey>
  >({
    queryKey: getMapReverseGeocodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.map['reverse-geocode'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMapReverseGeocode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapReverseGeocodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.map)['reverse-geocode']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMapReverseGeocodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMemoriesQueryKey(options?: Parameters<typeof client.memories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memories', '/memories', keyArgs] as const
}

export function getMemoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memories.get>>['error'], null>,
>(options?: Parameters<typeof client.memories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMemoriesQueryKey>
  >({
    queryKey: getMemoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.memories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMemories<
  TData = Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMemoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMemoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMemoriesMutationKey() {
  return ['memories', '/memories', 'POST'] as const
}

export function getPostMemoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.memories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.memories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.memories.post>[0]
      options?: Parameters<typeof client.memories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMemoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMemories<
  TError = Exclude<Awaited<ReturnType<typeof client.memories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.memories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.memories.post>[0]
            options?: Parameters<typeof client.memories.post>[1]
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
    const mutationDefaults = getPostMemoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMemoriesStatisticsQueryKey(
  options?: Parameters<typeof client.memories.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memories', '/memories/statistics', keyArgs] as const
}

export function getMemoriesStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.memories.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memories.statistics.get>>['error'], null>,
>(options?: Parameters<typeof client.memories.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.memories.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMemoriesStatisticsQueryKey>
  >({
    queryKey: getMemoriesStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.memories.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMemoriesStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.memories.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memories.statistics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.memories.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMemoriesStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memories.statistics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMemoriesStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMemoriesIdQueryKey(params: Parameters<typeof client.memories>[0]) {
  return ['memories', '/memories/{id}', params] as const
}

export function getMemoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.memories>[0],
  options?: Parameters<ReturnType<typeof client.memories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemoriesIdQueryKey>
  >({
    queryKey: getMemoriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .memories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMemoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.memories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMemoriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.memories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMemoriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutMemoriesIdMutationKey() {
  return ['memories', '/memories/{id}', 'PUT'] as const
}

export function getPutMemoriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.memories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.memories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.memories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMemoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMemoriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.memories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.memories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.memories>['put']>[1]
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
    const mutationDefaults = getPutMemoriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMemoriesIdMutationKey() {
  return ['memories', '/memories/{id}', 'DELETE'] as const
}

export function getDeleteMemoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.memories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.memories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.memories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMemoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMemoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.memories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.memories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.memories>['delete']>[1]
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
    const mutationDefaults = getDeleteMemoriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutMemoriesIdAssetsMutationKey() {
  return ['memories', '/memories/{id}/assets', 'PUT'] as const
}

export function getPutMemoriesIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.memories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.memories>['assets']['put']>[0]
      options?: Parameters<ReturnType<typeof client.memories>['assets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMemoriesIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memories(params).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMemoriesIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.memories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.memories>['assets']['put']>[0]
            options?: Parameters<ReturnType<typeof client.memories>['assets']['put']>[1]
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
    const mutationDefaults = getPutMemoriesIdAssetsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMemoriesIdAssetsMutationKey() {
  return ['memories', '/memories/{id}/assets', 'DELETE'] as const
}

export function getDeleteMemoriesIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.memories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.memories>['assets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.memories>['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMemoriesIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memories(params).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMemoriesIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.memories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.memories>['assets']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.memories>['assets']['delete']>[1]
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
    const mutationDefaults = getDeleteMemoriesIdAssetsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutNotificationsMutationKey() {
  return ['notifications', '/notifications', 'PUT'] as const
}

export function getPutNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.put>[0]
      options?: Parameters<typeof client.notifications.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.put>[0]
            options?: Parameters<typeof client.notifications.put>[1]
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
    const mutationDefaults = getPutNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteNotificationsMutationKey() {
  return ['notifications', '/notifications', 'DELETE'] as const
}

export function getDeleteNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.delete>[0]
      options?: Parameters<typeof client.notifications.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.delete>[0]
            options?: Parameters<typeof client.notifications.delete>[1]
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
    const mutationDefaults = getDeleteNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationsIdQueryKey(params: Parameters<typeof client.notifications>[0]) {
  return ['notifications', '/notifications/{id}', params] as const
}

export function getNotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdQueryKey>
  >({
    queryKey: getNotificationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'PUT'] as const
}

export function getPutNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.notifications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['put']>[1]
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
    const mutationDefaults = getPutNotificationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'DELETE'] as const
}

export function getDeleteNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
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
    const mutationDefaults = getDeleteNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAuthorizeMutationKey() {
  return ['oauth', '/oauth/authorize', 'POST'] as const
}

export function getPostOauthAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.authorize.post>[0]
      options?: Parameters<typeof client.oauth.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.authorize.post>[0]
            options?: Parameters<typeof client.oauth.authorize.post>[1]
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
    const mutationDefaults = getPostOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthBackchannelLogoutMutationKey() {
  return ['oauth', '/oauth/backchannel-logout', 'POST'] as const
}

export function getPostOauthBackchannelLogoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['backchannel-logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['backchannel-logout']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth)['backchannel-logout']['post']>[0]
      options?: Parameters<(typeof client.oauth)['backchannel-logout']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthBackchannelLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth['backchannel-logout'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthBackchannelLogout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['backchannel-logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['backchannel-logout']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth)['backchannel-logout']['post']>[0]
            options?: Parameters<(typeof client.oauth)['backchannel-logout']['post']>[1]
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
    const mutationDefaults = getPostOauthBackchannelLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthCallbackMutationKey() {
  return ['oauth', '/oauth/callback', 'POST'] as const
}

export function getPostOauthCallbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.callback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.callback.post>[0]
      options?: Parameters<typeof client.oauth.callback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.callback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.callback.post>[0]
            options?: Parameters<typeof client.oauth.callback.post>[1]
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
    const mutationDefaults = getPostOauthCallbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthLinkMutationKey() {
  return ['oauth', '/oauth/link', 'POST'] as const
}

export function getPostOauthLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.link.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.link.post>[0]
      options?: Parameters<typeof client.oauth.link.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthLink<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.link.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.link.post>[0]
            options?: Parameters<typeof client.oauth.link.post>[1]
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
    const mutationDefaults = getPostOauthLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauthMobileRedirectQueryKey() {
  return ['oauth', '/oauth/mobile-redirect'] as const
}

export function getOauthMobileRedirectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.oauth)['mobile-redirect']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthMobileRedirectQueryKey>
  >({
    queryKey: getOauthMobileRedirectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth['mobile-redirect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthMobileRedirect<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauthMobileRedirectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth)['mobile-redirect']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOauthMobileRedirectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOauthUnlinkMutationKey() {
  return ['oauth', '/oauth/unlink', 'POST'] as const
}

export function getPostOauthUnlinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.unlink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.unlink.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.unlink.post>[0]
      options?: Parameters<typeof client.oauth.unlink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthUnlinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.unlink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthUnlink<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.unlink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.unlink.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.unlink.post>[0]
            options?: Parameters<typeof client.oauth.unlink.post>[1]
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
    const mutationDefaults = getPostOauthUnlinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPartnersQueryKey(options: Parameters<typeof client.partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partners', '/partners', keyArgs] as const
}

export function getPartnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(options: Parameters<typeof client.partners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPartnersQueryKey>
  >({
    queryKey: getPartnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.partners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPartners<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPartnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.partners.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPartnersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPartnersMutationKey() {
  return ['partners', '/partners', 'POST'] as const
}

export function getPostPartnersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.partners.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.partners.post>[0]
      options?: Parameters<typeof client.partners.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartners<
  TError = Exclude<Awaited<ReturnType<typeof client.partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.partners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.partners.post>[0]
            options?: Parameters<typeof client.partners.post>[1]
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
    const mutationDefaults = getPostPartnersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPartnersIdMutationKey() {
  return ['partners', '/partners/{id}', 'PUT'] as const
}

export function getPutPartnersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.partners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.partners>['put']>[0]
      options?: Parameters<ReturnType<typeof client.partners>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partners(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPartnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.partners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.partners>['put']>[0]
            options?: Parameters<ReturnType<typeof client.partners>['put']>[1]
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
    const mutationDefaults = getPutPartnersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePartnersIdMutationKey() {
  return ['partners', '/partners/{id}', 'DELETE'] as const
}

export function getDeletePartnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.partners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.partners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.partners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.partners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.partners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.partners>['delete']>[1]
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
    const mutationDefaults = getDeletePartnersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPasskeysQueryKey(options?: Parameters<typeof client.passkeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['passkeys', '/passkeys', keyArgs] as const
}

export function getPasskeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.passkeys.get>>['error'], null>,
>(options?: Parameters<typeof client.passkeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPasskeysQueryKey>
  >({
    queryKey: getPasskeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.passkeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPasskeys<
  TData = Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.passkeys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPasskeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.passkeys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPasskeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPasskeysAuthenticationFinishMutationKey() {
  return ['passkeys', '/passkeys/authentication/finish', 'POST'] as const
}

export function getPostPasskeysAuthenticationFinishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.authentication.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.passkeys.authentication.finish.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.passkeys.authentication.finish.post>[0]
      options?: Parameters<typeof client.passkeys.authentication.finish.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasskeysAuthenticationFinishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passkeys.authentication.finish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPasskeysAuthenticationFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.authentication.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.passkeys.authentication.finish.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.passkeys.authentication.finish.post>[0]
            options?: Parameters<typeof client.passkeys.authentication.finish.post>[1]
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
    const mutationDefaults = getPostPasskeysAuthenticationFinishMutationOptions<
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

export function getPostPasskeysAuthenticationStartMutationKey() {
  return ['passkeys', '/passkeys/authentication/start', 'POST'] as const
}

export function getPostPasskeysAuthenticationStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.authentication.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.passkeys.authentication.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.passkeys.authentication.start.post>[0]
      options?: Parameters<typeof client.passkeys.authentication.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasskeysAuthenticationStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passkeys.authentication.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPasskeysAuthenticationStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.authentication.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.passkeys.authentication.start.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.passkeys.authentication.start.post>[0]
            options?: Parameters<typeof client.passkeys.authentication.start.post>[1]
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
    const mutationDefaults = getPostPasskeysAuthenticationStartMutationOptions<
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

export function getPostPasskeysRegistrationFinishMutationKey() {
  return ['passkeys', '/passkeys/registration/finish', 'POST'] as const
}

export function getPostPasskeysRegistrationFinishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.registration.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.passkeys.registration.finish.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.passkeys.registration.finish.post>[0]
      options?: Parameters<typeof client.passkeys.registration.finish.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasskeysRegistrationFinishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passkeys.registration.finish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPasskeysRegistrationFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.registration.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.passkeys.registration.finish.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.passkeys.registration.finish.post>[0]
            options?: Parameters<typeof client.passkeys.registration.finish.post>[1]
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
    const mutationDefaults = getPostPasskeysRegistrationFinishMutationOptions<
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

export function getPostPasskeysRegistrationStartMutationKey() {
  return ['passkeys', '/passkeys/registration/start', 'POST'] as const
}

export function getPostPasskeysRegistrationStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.registration.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.passkeys.registration.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.passkeys.registration.start.post>[0]
      options?: Parameters<typeof client.passkeys.registration.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasskeysRegistrationStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passkeys.registration.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPasskeysRegistrationStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.registration.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.passkeys.registration.start.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.passkeys.registration.start.post>[0]
            options?: Parameters<typeof client.passkeys.registration.start.post>[1]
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
    const mutationDefaults = getPostPasskeysRegistrationStartMutationOptions<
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

export function getPasskeysIdQueryKey(params: Parameters<typeof client.passkeys>[0]) {
  return ['passkeys', '/passkeys/{id}', params] as const
}

export function getPasskeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.passkeys>[0],
  options?: Parameters<ReturnType<typeof client.passkeys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPasskeysIdQueryKey>
  >({
    queryKey: getPasskeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .passkeys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPasskeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.passkeys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPasskeysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.passkeys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPasskeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeletePasskeysIdMutationKey() {
  return ['passkeys', '/passkeys/{id}', 'DELETE'] as const
}

export function getDeletePasskeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.passkeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.passkeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.passkeys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.passkeys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.passkeys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePasskeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passkeys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePasskeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.passkeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.passkeys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passkeys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.passkeys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.passkeys>['delete']>[1]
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
    const mutationDefaults = getDeletePasskeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchPasskeysIdMutationKey() {
  return ['passkeys', '/passkeys/{id}', 'PATCH'] as const
}

export function getPatchPasskeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.passkeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.passkeys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.passkeys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.passkeys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPasskeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passkeys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPasskeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.passkeys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passkeys>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.passkeys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.passkeys>['patch']>[1]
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
    const mutationDefaults = getPatchPasskeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(options?: Parameters<typeof client.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleQueryKey>
  >({
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutPeopleMutationKey() {
  return ['people', '/people', 'PUT'] as const
}

export function getPutPeopleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.people.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.people.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.people.put>[0]
      options?: Parameters<typeof client.people.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPeopleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPeople<
  TError = Exclude<Awaited<ReturnType<typeof client.people.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.put>[0]
            options?: Parameters<typeof client.people.put>[1]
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
    const mutationDefaults = getPutPeopleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPeopleMutationKey() {
  return ['people', '/people', 'POST'] as const
}

export function getPostPeopleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.people.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.people.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.people.post>[0]
      options?: Parameters<typeof client.people.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeopleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeople<
  TError = Exclude<Awaited<ReturnType<typeof client.people.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.post>[0]
            options?: Parameters<typeof client.people.post>[1]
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
    const mutationDefaults = getPostPeopleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePeopleMutationKey() {
  return ['people', '/people', 'DELETE'] as const
}

export function getDeletePeopleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.people.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.people.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.people.delete>[0]
      options?: Parameters<typeof client.people.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePeopleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePeople<
  TError = Exclude<Awaited<ReturnType<typeof client.people.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.delete>[0]
            options?: Parameters<typeof client.people.delete>[1]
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
    const mutationDefaults = getDeletePeopleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPeopleMergeMutationKey() {
  return ['people', '/people/merge', 'POST'] as const
}

export function getPostPeopleMergeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.people.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.people.merge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.people.merge.post>[0]
      options?: Parameters<typeof client.people.merge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeopleMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeopleMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.people.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.merge.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.merge.post>[0]
            options?: Parameters<typeof client.people.merge.post>[1]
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
    const mutationDefaults = getPostPeopleMergeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeopleUsersQueryKey(options?: Parameters<typeof client.people.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people/users', keyArgs] as const
}

export function getPeopleUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.get>>['error'], null>,
>(options?: Parameters<typeof client.people.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleUsersQueryKey>
  >({
    queryKey: getPeopleUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleUsers<
  TData = Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutPeopleUsersMutationKey() {
  return ['people', '/people/users', 'PUT'] as const
}

export function getPutPeopleUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.people.users.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.people.users.put>[0]
      options?: Parameters<typeof client.people.users.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPeopleUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people.users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPeopleUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.users.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.users.put>[0]
            options?: Parameters<typeof client.people.users.put>[1]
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
    const mutationDefaults = getPutPeopleUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePeopleUsersMutationKey() {
  return ['people', '/people/users', 'DELETE'] as const
}

export function getDeletePeopleUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.people.users.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.people.users.delete>[0]
      options?: Parameters<typeof client.people.users.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePeopleUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people.users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePeopleUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.users.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.users.delete>[0]
            options?: Parameters<typeof client.people.users.delete>[1]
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
    const mutationDefaults = getDeletePeopleUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeopleIdQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}', params] as const
}

export function getPeopleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdQueryKey>
  >({
    queryKey: getPeopleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPeopleIdMutationKey() {
  return ['people', '/people/{id}', 'PUT'] as const
}

export function getPutPeopleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.people>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.people>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.people>['put']>[0]
      options?: Parameters<ReturnType<typeof client.people>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPeopleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPeopleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.people>['put']>[0]
            options?: Parameters<ReturnType<typeof client.people>['put']>[1]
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
    const mutationDefaults = getPutPeopleIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePeopleIdMutationKey() {
  return ['people', '/people/{id}', 'DELETE'] as const
}

export function getDeletePeopleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.people>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.people>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.people>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePeopleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePeopleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.people>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.people>['delete']>[1]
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
    const mutationDefaults = getDeletePeopleIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPeopleIdMergeMutationKey() {
  return ['people', '/people/{id}/merge', 'POST'] as const
}

export function getPostPeopleIdMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.people>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.people>['merge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.people>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPeopleIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people(params).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPeopleIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.people>['merge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.people>['merge']['post']>[1]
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
    const mutationDefaults = getPostPeopleIdMergeMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPeopleIdReassignMutationKey() {
  return ['people', '/people/{id}/reassign', 'PUT'] as const
}

export function getPutPeopleIdReassignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['reassign']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.people>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['reassign']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.people>['reassign']['put']>[0]
      options?: Parameters<ReturnType<typeof client.people>['reassign']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPeopleIdReassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.people(params).reassign.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPeopleIdReassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['reassign']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['reassign']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.people>['reassign']['put']>[0]
            options?: Parameters<ReturnType<typeof client.people>['reassign']['put']>[1]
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
    const mutationDefaults = getPutPeopleIdReassignMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPeopleIdStatisticsQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/statistics', params] as const
}

export function getPeopleIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdStatisticsQueryKey>
  >({
    queryKey: getPeopleIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeopleIdStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPeopleIdThumbnailQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/thumbnail', params] as const
}

export function getPeopleIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdThumbnailQueryKey>
  >({
    queryKey: getPeopleIdThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPeopleIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdThumbnailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['thumbnail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdThumbnailQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPluginsQueryKey(options?: Parameters<typeof client.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins', keyArgs] as const
}

export function getPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsQueryKey>
  >({
    queryKey: getPluginsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPluginsMethodsQueryKey(
  options?: Parameters<typeof client.plugins.methods.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins/methods', keyArgs] as const
}

export function getPluginsMethodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.methods.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsMethodsQueryKey>
  >({
    queryKey: getPluginsMethodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsMethods<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.methods.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsMethodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.methods.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsMethodsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPluginsTemplatesQueryKey() {
  return ['plugins', '/plugins/templates'] as const
}

export function getPluginsTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.plugins.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsTemplatesQueryKey>
  >({
    queryKey: getPluginsTemplatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.plugins.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.plugins.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPluginsIdQueryKey(params: Parameters<typeof client.plugins>[0]) {
  return ['plugins', '/plugins/{id}', params] as const
}

export function getPluginsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugins>[0],
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsIdQueryKey>
  >({
    queryKey: getPluginsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plugins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPluginsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.plugins>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPluginsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPluginsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPublicConfigQueryKey() {
  return ['public', '/public/config'] as const
}

export function getPublicConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.config.get>>['error'], null>,
>(options?: Parameters<typeof client.public.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicConfigQueryKey>
  >({
    queryKey: getPublicConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPublicConfig<
  TData = Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPublicConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPublicConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPublicConfigDefaultsQueryKey() {
  return ['public', '/public/config/defaults'] as const
}

export function getPublicConfigDefaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.config.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.config.defaults.get>>['error'], null>,
>(options?: Parameters<typeof client.public.config.defaults.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.public.config.defaults.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicConfigDefaultsQueryKey>
  >({
    queryKey: getPublicConfigDefaultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.config.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPublicConfigDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.config.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.config.defaults.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.public.config.defaults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicConfigDefaultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.config.defaults.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPublicConfigDefaultsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQueuesQueryKey() {
  return ['queues', '/queues'] as const
}

export function getQueuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queues.get>>['error'], null>,
>(options?: Parameters<typeof client.queues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueryKey>
  >({
    queryKey: getQueuesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQueues<
  TData = Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queues.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQueuesNameQueryKey(params: Parameters<typeof client.queues>[0]) {
  return ['queues', '/queues/{name}', params] as const
}

export function getQueuesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesNameQueryKey>
  >({
    queryKey: getQueuesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueuesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutQueuesNameMutationKey() {
  return ['queues', '/queues/{name}', 'PUT'] as const
}

export function getPutQueuesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.queues>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.queues>['put']>[0]
      options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQueuesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQueuesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.queues>['put']>[0]
            options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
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
    const mutationDefaults = getPutQueuesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueuesNameJobsQueryKey(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{name}/jobs', params, keyArgs] as const
}

export function getQueuesNameJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesNameJobsQueryKey>
  >({
    queryKey: getQueuesNameJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesNameJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueuesNameJobsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteQueuesNameJobsMutationKey() {
  return ['queues', '/queues/{name}/jobs', 'DELETE'] as const
}

export function getDeleteQueuesNameJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.queues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.queues>['jobs']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.queues>['jobs']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQueuesNameJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(params).jobs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteQueuesNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.queues>['jobs']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.queues>['jobs']['delete']>[1]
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
    const mutationDefaults = getDeleteQueuesNameJobsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSearchCitiesQueryKey() {
  return ['search', '/search/cities'] as const
}

export function getSearchCitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.cities.get>>['error'], null>,
>(options?: Parameters<typeof client.search.cities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCitiesQueryKey>
  >({
    queryKey: getSearchCitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.cities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCities<
  TData = Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.cities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.cities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchExploreQueryKey() {
  return ['search', '/search/explore'] as const
}

export function getSearchExploreQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.explore.get>>['error'], null>,
>(options?: Parameters<typeof client.search.explore.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchExploreQueryKey>
  >({
    queryKey: getSearchExploreQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.explore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchExplore<
  TData = Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.explore.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchExploreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.explore.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchExploreQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSearchLargeAssetsMutationKey() {
  return ['search', '/search/large-assets', 'POST'] as const
}

export function getPostSearchLargeAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['large-assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.search)['large-assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.search)['large-assets']['post']>[0]
      options?: Parameters<(typeof client.search)['large-assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchLargeAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search['large-assets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchLargeAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['large-assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search)['large-assets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.search)['large-assets']['post']>[0]
            options?: Parameters<(typeof client.search)['large-assets']['post']>[1]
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
    const mutationDefaults = getPostSearchLargeAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSearchMetadataMutationKey() {
  return ['search', '/search/metadata', 'POST'] as const
}

export function getPostSearchMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.metadata.post>[0]
      options?: Parameters<typeof client.search.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.search.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.metadata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.metadata.post>[0]
            options?: Parameters<typeof client.search.metadata.post>[1]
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
    const mutationDefaults = getPostSearchMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSearchPersonQueryKey(options: Parameters<typeof client.search.person.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/person', keyArgs] as const
}

export function getSearchPersonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.person.get>>['error'], null>,
>(options: Parameters<typeof client.search.person.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchPersonQueryKey>
  >({
    queryKey: getSearchPersonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.person.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchPerson<
  TData = Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.person.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchPersonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.person.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchPersonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchPlacesQueryKey(options: Parameters<typeof client.search.places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/places', keyArgs] as const
}

export function getSearchPlacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.places.get>>['error'], null>,
>(options: Parameters<typeof client.search.places.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchPlacesQueryKey>
  >({
    queryKey: getSearchPlacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.places.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchPlaces<
  TData = Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.places.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchPlacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.places.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchPlacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSearchRandomMutationKey() {
  return ['search', '/search/random', 'POST'] as const
}

export function getPostSearchRandomMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.random.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.random.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.random.post>[0]
      options?: Parameters<typeof client.search.random.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchRandomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.random.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchRandom<
  TError = Exclude<Awaited<ReturnType<typeof client.search.random.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.random.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.random.post>[0]
            options?: Parameters<typeof client.search.random.post>[1]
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
    const mutationDefaults = getPostSearchRandomMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSearchSmartMutationKey() {
  return ['search', '/search/smart', 'POST'] as const
}

export function getPostSearchSmartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.smart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.smart.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.smart.post>[0]
      options?: Parameters<typeof client.search.smart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchSmartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.smart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchSmart<
  TError = Exclude<Awaited<ReturnType<typeof client.search.smart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.smart.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.smart.post>[0]
            options?: Parameters<typeof client.search.smart.post>[1]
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
    const mutationDefaults = getPostSearchSmartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSearchStatisticsMutationKey() {
  return ['search', '/search/statistics', 'POST'] as const
}

export function getPostSearchStatisticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.statistics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.statistics.post>[0]
      options?: Parameters<typeof client.search.statistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.search.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.statistics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.statistics.post>[0]
            options?: Parameters<typeof client.search.statistics.post>[1]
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
    const mutationDefaults = getPostSearchStatisticsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSearchSuggestionsQueryKey(
  options: Parameters<typeof client.search.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/suggestions', keyArgs] as const
}

export function getSearchSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.suggestions.get>>['error'], null>,
>(options: Parameters<typeof client.search.suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchSuggestionsQueryKey>
  >({
    queryKey: getSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.suggestions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchSuggestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.suggestions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchSuggestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerAboutQueryKey() {
  return ['server', '/server/about'] as const
}

export function getServerAboutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.about.get>>['error'], null>,
>(options?: Parameters<typeof client.server.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerAboutQueryKey>
  >({
    queryKey: getServerAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerAbout<
  TData = Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.about.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerAboutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.about.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerAboutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerApkLinksQueryKey() {
  return ['server', '/server/apk-links'] as const
}

export function getServerApkLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.server)['apk-links']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServerApkLinksQueryKey>
  >({
    queryKey: getServerApkLinksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server['apk-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerApkLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServerApkLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['apk-links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerApkLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerConfigQueryKey() {
  return ['server', '/server/config'] as const
}

export function getServerConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.config.get>>['error'], null>,
>(options?: Parameters<typeof client.server.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerConfigQueryKey>
  >({
    queryKey: getServerConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerConfig<
  TData = Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerFeaturesQueryKey() {
  return ['server', '/server/features'] as const
}

export function getServerFeaturesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.features.get>>['error'], null>,
>(options?: Parameters<typeof client.server.features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerFeaturesQueryKey>
  >({
    queryKey: getServerFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.features.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.features.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerLicenseQueryKey() {
  return ['server', '/server/license'] as const
}

export function getServerLicenseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.get>>['error'], null>,
>(options?: Parameters<typeof client.server.license.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerLicenseQueryKey>
  >({
    queryKey: getServerLicenseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerLicense<
  TData = Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerLicenseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.license.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerLicenseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutServerLicenseMutationKey() {
  return ['server', '/server/license', 'PUT'] as const
}

export function getPutServerLicenseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.server.license.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.server.license.put>[0]
      options?: Parameters<typeof client.server.license.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServerLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.server.license.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutServerLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.server.license.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.server.license.put>[0]
            options?: Parameters<typeof client.server.license.put>[1]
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
    const mutationDefaults = getPutServerLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteServerLicenseMutationKey() {
  return ['server', '/server/license', 'DELETE'] as const
}

export function getDeleteServerLicenseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.server.license.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.server.license.delete>[0]
      options?: Parameters<typeof client.server.license.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServerLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.server.license.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteServerLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.server.license.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.server.license.delete>[0]
            options?: Parameters<typeof client.server.license.delete>[1]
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
    const mutationDefaults = getDeleteServerLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServerMediaTypesQueryKey() {
  return ['server', '/server/media-types'] as const
}

export function getServerMediaTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['media-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.server)['media-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServerMediaTypesQueryKey>
  >({
    queryKey: getServerMediaTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server['media-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerMediaTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['media-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServerMediaTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['media-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerMediaTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerPingQueryKey() {
  return ['server', '/server/ping'] as const
}

export function getServerPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.server.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerPingQueryKey>
  >({
    queryKey: getServerPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerPing<
  TData = Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.ping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.ping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerStatisticsQueryKey() {
  return ['server', '/server/statistics'] as const
}

export function getServerStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.server.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.statistics.get>>['error'], null>,
>(options?: Parameters<typeof client.server.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerStatisticsQueryKey>
  >({
    queryKey: getServerStatisticsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.server.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.statistics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.server.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServerStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.statistics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerStorageQueryKey() {
  return ['server', '/server/storage'] as const
}

export function getServerStorageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.storage.get>>['error'], null>,
>(options?: Parameters<typeof client.server.storage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerStorageQueryKey>
  >({
    queryKey: getServerStorageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerStorage<
  TData = Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.storage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerStorageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.storage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerStorageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerVersionQueryKey() {
  return ['server', '/server/version'] as const
}

export function getServerVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.version.get>>['error'], null>,
>(options?: Parameters<typeof client.server.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerVersionQueryKey>
  >({
    queryKey: getServerVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerVersion<
  TData = Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerVersionCheckQueryKey() {
  return ['server', '/server/version-check'] as const
}

export function getServerVersionCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['version-check']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.server)['version-check']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServerVersionCheckQueryKey>
  >({
    queryKey: getServerVersionCheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server['version-check'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerVersionCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['version-check']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServerVersionCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['version-check']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerVersionCheckQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServerVersionHistoryQueryKey() {
  return ['server', '/server/version-history'] as const
}

export function getServerVersionHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['version-history']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.server)['version-history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServerVersionHistoryQueryKey>
  >({
    queryKey: getServerVersionHistoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server['version-history'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServerVersionHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['version-history']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServerVersionHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['version-history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerVersionHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSessionsQueryKey() {
  return ['sessions', '/sessions'] as const
}

export function getSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsQueryKey>
  >({
    queryKey: getSessionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSessionsMutationKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function getPostSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options?: Parameters<typeof client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sessions.post>[0]
            options?: Parameters<typeof client.sessions.post>[1]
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
    const mutationDefaults = getPostSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSessionsMutationKey() {
  return ['sessions', '/sessions', 'DELETE'] as const
}

export function getDeleteSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sessions.delete>[0]
      options?: Parameters<typeof client.sessions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sessions.delete>[0]
            options?: Parameters<typeof client.sessions.delete>[1]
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
    const mutationDefaults = getDeleteSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSessionsIdMutationKey() {
  return ['sessions', '/sessions/{id}', 'PUT'] as const
}

export function getPutSessionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSessionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sessions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['put']>[1]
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
    const mutationDefaults = getPutSessionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSessionsIdMutationKey() {
  return ['sessions', '/sessions/{id}', 'DELETE'] as const
}

export function getDeleteSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['delete']>[1]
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
    const mutationDefaults = getDeleteSessionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsIdLockMutationKey() {
  return ['sessions', '/sessions/{id}/lock', 'POST'] as const
}

export function getPostSessionsIdLockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sessions>['lock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['lock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessionsIdLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['lock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sessions>['lock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['lock']['post']>[1]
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
    const mutationDefaults = getPostSessionsIdLockMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSharedLinksQueryKey(
  options?: Parameters<(typeof client)['shared-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared-links', '/shared-links', keyArgs] as const
}

export function getSharedLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-links']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['shared-links']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['shared-links']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLinksQueryKey>
  >({
    queryKey: getSharedLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-links']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSharedLinksMutationKey() {
  return ['shared-links', '/shared-links', 'POST'] as const
}

export function getPostSharedLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['shared-links']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['shared-links']['post']>[0]
      options?: Parameters<(typeof client)['shared-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharedLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shared-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharedLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shared-links']['post']>[0]
            options?: Parameters<(typeof client)['shared-links']['post']>[1]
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
    const mutationDefaults = getPostSharedLinksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSharedLinksLoginMutationKey() {
  return ['shared-links', '/shared-links/login', 'POST'] as const
}

export function getPostSharedLinksLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared-links']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shared-links']['login']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['shared-links']['login']['post']>[0]
      options?: Parameters<(typeof client)['shared-links']['login']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharedLinksLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shared-links'].login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharedLinksLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared-links']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['login']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shared-links']['login']['post']>[0]
            options?: Parameters<(typeof client)['shared-links']['login']['post']>[1]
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
    const mutationDefaults = getPostSharedLinksLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSharedLinksMeQueryKey(
  options?: Parameters<(typeof client)['shared-links']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared-links', '/shared-links/me', keyArgs] as const
}

export function getSharedLinksMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['shared-links']['me']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLinksMeQueryKey>
  >({
    queryKey: getSharedLinksMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared-links'].me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedLinksMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLinksMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-links']['me']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedLinksMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSharedLinksIdQueryKey(params: Parameters<(typeof client)['shared-links']>[0]) {
  return ['shared-links', '/shared-links/{id}', params] as const
}

export function getSharedLinksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shared-links']>[0],
  options?: Parameters<ReturnType<(typeof client)['shared-links']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharedLinksIdQueryKey>
  >({
    queryKey: getSharedLinksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared-links'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSharedLinksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['shared-links']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharedLinksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['shared-links']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharedLinksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSharedLinksIdMutationKey() {
  return ['shared-links', '/shared-links/{id}', 'DELETE'] as const
}

export function getDeleteSharedLinksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['shared-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['shared-links']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['shared-links']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSharedLinksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shared-links'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSharedLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['shared-links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['shared-links']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['shared-links']>['delete']>[1]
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
    const mutationDefaults = getDeleteSharedLinksIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSharedLinksIdMutationKey() {
  return ['shared-links', '/shared-links/{id}', 'PATCH'] as const
}

export function getPatchSharedLinksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['shared-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['shared-links']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['shared-links']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSharedLinksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shared-links'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSharedLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['shared-links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['shared-links']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['shared-links']>['patch']>[1]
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
    const mutationDefaults = getPatchSharedLinksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSharedLinksIdAssetsMutationKey() {
  return ['shared-links', '/shared-links/{id}/assets', 'PUT'] as const
}

export function getPutSharedLinksIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['shared-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSharedLinksIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shared-links'](params).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSharedLinksIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['shared-links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['put']>[1]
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
    const mutationDefaults = getPutSharedLinksIdAssetsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSharedLinksIdAssetsMutationKey() {
  return ['shared-links', '/shared-links/{id}/assets', 'DELETE'] as const
}

export function getDeleteSharedLinksIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['shared-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSharedLinksIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shared-links'](params).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSharedLinksIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['shared-links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['shared-links']>['assets']['delete']>[1]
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
    const mutationDefaults = getDeleteSharedLinksIdAssetsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStacksQueryKey(options?: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function getStacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options?: Parameters<typeof client.stacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStacksQueryKey>
  >({
    queryKey: getStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStacksMutationKey() {
  return ['stacks', '/stacks', 'POST'] as const
}

export function getPostStacksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.post>[0]
      options?: Parameters<typeof client.stacks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.post>[0]
            options?: Parameters<typeof client.stacks.post>[1]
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
    const mutationDefaults = getPostStacksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteStacksMutationKey() {
  return ['stacks', '/stacks', 'DELETE'] as const
}

export function getDeleteStacksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stacks.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.delete>[0]
      options?: Parameters<typeof client.stacks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.delete>[0]
            options?: Parameters<typeof client.stacks.delete>[1]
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
    const mutationDefaults = getDeleteStacksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStacksIdQueryKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{id}', params] as const
}

export function getStacksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: Parameters<ReturnType<typeof client.stacks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStacksIdQueryKey>
  >({
    queryKey: getStacksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStacksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStacksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStacksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'PUT'] as const
}

export function getPutStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStacksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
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
    const mutationDefaults = getPutStacksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'DELETE'] as const
}

export function getDeleteStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStacksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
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
    const mutationDefaults = getDeleteStacksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteStacksIdAssetsAssetIdMutationKey() {
  return ['stacks', '/stacks/{id}/assets/{assetId}', 'DELETE'] as const
}

export function getDeleteStacksIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stacks>[0],
  params2: Parameters<ReturnType<typeof client.stacks>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStacksIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).assets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStacksIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  params2: () => Parameters<ReturnType<typeof client.stacks>['assets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']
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
    const mutationDefaults = getDeleteStacksIdAssetsAssetIdMutationOptions<TError, TOnMutateResult>(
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

export function getSyncAckQueryKey() {
  return ['sync', '/sync/ack'] as const
}

export function getSyncAckQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.get>>['error'], null>,
>(options?: Parameters<typeof client.sync.ack.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSyncAckQueryKey>
  >({
    queryKey: getSyncAckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync.ack.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSyncAck<
  TData = Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSyncAckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.ack.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncAckQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSyncAckMutationKey() {
  return ['sync', '/sync/ack', 'POST'] as const
}

export function getPostSyncAckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.ack.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.ack.post>[0]
      options?: Parameters<typeof client.sync.ack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncAckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.ack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncAck<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ack.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.ack.post>[0]
            options?: Parameters<typeof client.sync.ack.post>[1]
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
    const mutationDefaults = getPostSyncAckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSyncAckMutationKey() {
  return ['sync', '/sync/ack', 'DELETE'] as const
}

export function getDeleteSyncAckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.ack.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.ack.delete>[0]
      options?: Parameters<typeof client.sync.ack.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSyncAckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.ack.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSyncAck<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ack.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.ack.delete>[0]
            options?: Parameters<typeof client.sync.ack.delete>[1]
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
    const mutationDefaults = getDeleteSyncAckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncStreamMutationKey() {
  return ['sync', '/sync/stream', 'POST'] as const
}

export function getPostSyncStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.stream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.stream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.stream.post>[0]
      options?: Parameters<typeof client.sync.stream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.stream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.stream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.stream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.stream.post>[0]
            options?: Parameters<typeof client.sync.stream.post>[1]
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
    const mutationDefaults = getPostSyncStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemConfigQueryKey() {
  return ['system-config', '/system-config'] as const
}

export function getSystemConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-config']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['system-config']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['system-config']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConfigQueryKey>
  >({
    queryKey: getSystemConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-config']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSystemConfigMutationKey() {
  return ['system-config', '/system-config', 'PUT'] as const
}

export function getPutSystemConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-config']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['system-config']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['system-config']['put']>[0]
      options?: Parameters<(typeof client)['system-config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['system-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSystemConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-config']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['system-config']['put']>[0]
            options?: Parameters<(typeof client)['system-config']['put']>[1]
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
    const mutationDefaults = getPutSystemConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemConfigDefaultsQueryKey() {
  return ['system-config', '/system-config/defaults'] as const
}

export function getSystemConfigDefaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['system-config']['defaults']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConfigDefaultsQueryKey>
  >({
    queryKey: getSystemConfigDefaultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-config'].defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConfigDefaults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConfigDefaultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-config']['defaults']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemConfigDefaultsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemConfigStorageTemplateOptionsQueryKey() {
  return ['system-config', '/system-config/storage-template-options'] as const
}

export function getSystemConfigStorageTemplateOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['storage-template-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['system-config']['storage-template-options']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['system-config']['storage-template-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['system-config']['storage-template-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConfigStorageTemplateOptionsQueryKey>
  >({
    queryKey: getSystemConfigStorageTemplateOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-config']['storage-template-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConfigStorageTemplateOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['storage-template-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['system-config']['storage-template-options']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['system-config']['storage-template-options']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConfigStorageTemplateOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-config']['storage-template-options']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemConfigStorageTemplateOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSystemMetadataAdminOnboardingQueryKey() {
  return ['system-metadata', '/system-metadata/admin-onboarding'] as const
}

export function getSystemMetadataAdminOnboardingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['system-metadata']['admin-onboarding']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemMetadataAdminOnboardingQueryKey>
  >({
    queryKey: getSystemMetadataAdminOnboardingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-metadata']['admin-onboarding'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemMetadataAdminOnboarding<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemMetadataAdminOnboardingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-metadata']['admin-onboarding']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemMetadataAdminOnboardingQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSystemMetadataAdminOnboardingMutationKey() {
  return ['system-metadata', '/system-metadata/admin-onboarding', 'POST'] as const
}

export function getPostSystemMetadataAdminOnboardingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['system-metadata']['admin-onboarding']['post']>[0]
      options?: Parameters<(typeof client)['system-metadata']['admin-onboarding']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemMetadataAdminOnboardingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['system-metadata']['admin-onboarding'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemMetadataAdminOnboarding<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['system-metadata']['admin-onboarding']['post']>[0]
            options?: Parameters<(typeof client)['system-metadata']['admin-onboarding']['post']>[1]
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
    const mutationDefaults = getPostSystemMetadataAdminOnboardingMutationOptions<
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

export function getSystemMetadataReverseGeocodingStateQueryKey() {
  return ['system-metadata', '/system-metadata/reverse-geocoding-state'] as const
}

export function getSystemMetadataReverseGeocodingStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemMetadataReverseGeocodingStateQueryKey>
  >({
    queryKey: getSystemMetadataReverseGeocodingStateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-metadata']['reverse-geocoding-state'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemMetadataReverseGeocodingState<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemMetadataReverseGeocodingStateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemMetadataReverseGeocodingStateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSystemMetadataVersionCheckStateQueryKey() {
  return ['system-metadata', '/system-metadata/version-check-state'] as const
}

export function getSystemMetadataVersionCheckStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['system-metadata']['version-check-state']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemMetadataVersionCheckStateQueryKey>
  >({
    queryKey: getSystemMetadataVersionCheckStateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['system-metadata']['version-check-state'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemMetadataVersionCheckState<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemMetadataVersionCheckStateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-metadata']['version-check-state']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemMetadataVersionCheckStateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTagsQueryKey() {
  return ['tags', '/tags'] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutTagsMutationKey() {
  return ['tags', '/tags', 'PUT'] as const
}

export function getPutTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.put>[0]
      options?: Parameters<typeof client.tags.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.put>[0]
            options?: Parameters<typeof client.tags.put>[1]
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
    const mutationDefaults = getPutTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
    const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTagsAssetsMutationKey() {
  return ['tags', '/tags/assets', 'PUT'] as const
}

export function getPutTagsAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.assets.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.assets.put>[0]
      options?: Parameters<typeof client.tags.assets.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.assets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.assets.put>[0]
            options?: Parameters<typeof client.tags.assets.put>[1]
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
    const mutationDefaults = getPutTagsAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsIdQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{id}', params] as const
}

export function getTagsIdQueryOptions<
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
    ReturnType<typeof getTagsIdQueryKey>
  >({
    queryKey: getTagsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTagsIdMutationKey() {
  return ['tags', '/tags/{id}', 'PUT'] as const
}

export function getPutTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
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
    const mutationDefaults = getPutTagsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTagsIdMutationKey() {
  return ['tags', '/tags/{id}', 'DELETE'] as const
}

export function getDeleteTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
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
    const mutationDefaults = getDeleteTagsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTagsIdAssetsMutationKey() {
  return ['tags', '/tags/{id}/assets', 'PUT'] as const
}

export function getPutTagsIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['assets']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['assets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTagsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['assets']['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['assets']['put']>[1]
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
    const mutationDefaults = getPutTagsIdAssetsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTagsIdAssetsMutationKey() {
  return ['tags', '/tags/{id}/assets', 'DELETE'] as const
}

export function getDeleteTagsIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['assets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['assets']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['assets']['delete']>[1]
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
    const mutationDefaults = getDeleteTagsIdAssetsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTimelineBucketQueryKey(
  options: Parameters<typeof client.timeline.bucket.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline/bucket', keyArgs] as const
}

export function getTimelineBucketQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.bucket.get>>['error'], null>,
>(options: Parameters<typeof client.timeline.bucket.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineBucketQueryKey>
  >({
    queryKey: getTimelineBucketQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeline.bucket.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimelineBucket<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.bucket.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineBucketQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timeline.bucket.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTimelineBucketQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTimelineBucketsQueryKey(
  options?: Parameters<typeof client.timeline.buckets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline/buckets', keyArgs] as const
}

export function getTimelineBucketsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.buckets.get>>['error'], null>,
>(options?: Parameters<typeof client.timeline.buckets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineBucketsQueryKey>
  >({
    queryKey: getTimelineBucketsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeline.buckets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimelineBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.buckets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineBucketsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.buckets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimelineBucketsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTrashEmptyMutationKey() {
  return ['trash', '/trash/empty', 'POST'] as const
}

export function getPostTrashEmptyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.empty.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.trash.empty.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.trash.empty.post>[0]
      options?: Parameters<typeof client.trash.empty.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrashEmptyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trash.empty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTrashEmpty<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.empty.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.trash.empty.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.trash.empty.post>[0]
            options?: Parameters<typeof client.trash.empty.post>[1]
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
    const mutationDefaults = getPostTrashEmptyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTrashRestoreMutationKey() {
  return ['trash', '/trash/restore', 'POST'] as const
}

export function getPostTrashRestoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.trash.restore.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.trash.restore.post>[0]
      options?: Parameters<typeof client.trash.restore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrashRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trash.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTrashRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.trash.restore.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.trash.restore.post>[0]
            options?: Parameters<typeof client.trash.restore.post>[1]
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
    const mutationDefaults = getPostTrashRestoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTrashRestoreAssetsMutationKey() {
  return ['trash', '/trash/restore/assets', 'POST'] as const
}

export function getPostTrashRestoreAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.restore.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.trash.restore.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.trash.restore.assets.post>[0]
      options?: Parameters<typeof client.trash.restore.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrashRestoreAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trash.restore.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTrashRestoreAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.restore.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.trash.restore.assets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.trash.restore.assets.post>[0]
            options?: Parameters<typeof client.trash.restore.assets.post>[1]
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
    const mutationDefaults = getPostTrashRestoreAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersMeMutationKey() {
  return ['users', '/users/me', 'PUT'] as const
}

export function getPutUsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.put>[0]
      options?: Parameters<typeof client.users.me.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.put>[0]
            options?: Parameters<typeof client.users.me.put>[1]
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
    const mutationDefaults = getPutUsersMeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersMeCalendarHeatmapQueryKey(
  options?: Parameters<(typeof client.users.me)['calendar-heatmap']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/calendar-heatmap', keyArgs] as const
}

export function getUsersMeCalendarHeatmapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.users.me)['calendar-heatmap']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeCalendarHeatmapQueryKey>
  >({
    queryKey: getUsersMeCalendarHeatmapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me['calendar-heatmap'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMeCalendarHeatmap<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeCalendarHeatmapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users.me)['calendar-heatmap']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeCalendarHeatmapQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsersMeLicenseQueryKey() {
  return ['users', '/users/me/license'] as const
}

export function getUsersMeLicenseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.license.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeLicenseQueryKey>
  >({
    queryKey: getUsersMeLicenseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMeLicense<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeLicenseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.license.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeLicenseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersMeLicenseMutationKey() {
  return ['users', '/users/me/license', 'PUT'] as const
}

export function getPutUsersMeLicenseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.license.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.license.put>[0]
      options?: Parameters<typeof client.users.me.license.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.license.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersMeLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.license.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.license.put>[0]
            options?: Parameters<typeof client.users.me.license.put>[1]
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
    const mutationDefaults = getPutUsersMeLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersMeLicenseMutationKey() {
  return ['users', '/users/me/license', 'DELETE'] as const
}

export function getDeleteUsersMeLicenseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.license.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.license.delete>[0]
      options?: Parameters<typeof client.users.me.license.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.license.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersMeLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.license.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.users.me.license.delete>[0]
            options?: Parameters<typeof client.users.me.license.delete>[1]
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
    const mutationDefaults = getDeleteUsersMeLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersMeOnboardingQueryKey() {
  return ['users', '/users/me/onboarding'] as const
}

export function getUsersMeOnboardingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.onboarding.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.onboarding.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.onboarding.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeOnboardingQueryKey>
  >({
    queryKey: getUsersMeOnboardingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.onboarding.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMeOnboarding<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.onboarding.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.onboarding.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeOnboardingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.onboarding.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeOnboardingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersMeOnboardingMutationKey() {
  return ['users', '/users/me/onboarding', 'PUT'] as const
}

export function getPutUsersMeOnboardingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.onboarding.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.onboarding.put>[0]
      options?: Parameters<typeof client.users.me.onboarding.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeOnboardingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.onboarding.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersMeOnboarding<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.onboarding.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.onboarding.put>[0]
            options?: Parameters<typeof client.users.me.onboarding.put>[1]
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
    const mutationDefaults = getPutUsersMeOnboardingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersMeOnboardingMutationKey() {
  return ['users', '/users/me/onboarding', 'DELETE'] as const
}

export function getDeleteUsersMeOnboardingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.onboarding.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.onboarding.delete>[0]
      options?: Parameters<typeof client.users.me.onboarding.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeOnboardingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.onboarding.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersMeOnboarding<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.onboarding.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.users.me.onboarding.delete>[0]
            options?: Parameters<typeof client.users.me.onboarding.delete>[1]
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
    const mutationDefaults = getDeleteUsersMeOnboardingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersMePreferencesQueryKey() {
  return ['users', '/users/me/preferences'] as const
}

export function getUsersMePreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.preferences.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.preferences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.preferences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMePreferencesQueryKey>
  >({
    queryKey: getUsersMePreferencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersMePreferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.preferences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.preferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMePreferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.preferences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMePreferencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersMePreferencesMutationKey() {
  return ['users', '/users/me/preferences', 'PUT'] as const
}

export function getPutUsersMePreferencesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.preferences.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.preferences.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.preferences.put>[0]
      options?: Parameters<typeof client.users.me.preferences.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMePreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersMePreferences<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.preferences.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.preferences.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.preferences.put>[0]
            options?: Parameters<typeof client.users.me.preferences.put>[1]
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
    const mutationDefaults = getPutUsersMePreferencesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersProfileImageMutationKey() {
  return ['users', '/users/profile-image', 'POST'] as const
}

export function getPostUsersProfileImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['profile-image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['profile-image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['profile-image']['post']>[0]
      options?: Parameters<(typeof client.users)['profile-image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersProfileImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['profile-image'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersProfileImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['profile-image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users)['profile-image']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.users)['profile-image']['post']>[0]
            options?: Parameters<(typeof client.users)['profile-image']['post']>[1]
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
    const mutationDefaults = getPostUsersProfileImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersProfileImageMutationKey() {
  return ['users', '/users/profile-image', 'DELETE'] as const
}

export function getDeleteUsersProfileImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['profile-image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['profile-image']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.users)['profile-image']['delete']>[0]
      options?: Parameters<(typeof client.users)['profile-image']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersProfileImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['profile-image'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersProfileImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['profile-image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users)['profile-image']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.users)['profile-image']['delete']>[0]
            options?: Parameters<(typeof client.users)['profile-image']['delete']>[1]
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
    const mutationDefaults = getDeleteUsersProfileImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersIdProfileImageQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/profile-image', params] as const
}

export function getUsersIdProfileImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdProfileImageQueryKey>
  >({
    queryKey: getUsersIdProfileImageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['profile-image'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIdProfileImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdProfileImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdProfileImageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getViewFolderQueryKey(options: Parameters<typeof client.view.folder.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['view', '/view/folder', keyArgs] as const
}

export function getViewFolderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.view.folder.get>>['error'], null>,
>(options: Parameters<typeof client.view.folder.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewFolderQueryKey>
  >({
    queryKey: getViewFolderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.view.folder.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createViewFolder<
  TData = Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.view.folder.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getViewFolderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.view.folder.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getViewFolderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getViewFolderUniquePathsQueryKey() {
  return ['view', '/view/folder/unique-paths'] as const
}

export function getViewFolderUniquePathsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.view.folder)['unique-paths']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getViewFolderUniquePathsQueryKey>
  >({
    queryKey: getViewFolderUniquePathsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.view.folder['unique-paths'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createViewFolderUniquePaths<
  TData = Extract<
    Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getViewFolderUniquePathsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.view.folder)['unique-paths']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getViewFolderUniquePathsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWorkflowsQueryKey(options?: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function getWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsQueryKey>
  >({
    queryKey: getWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWorkflowsMutationKey() {
  return ['workflows', '/workflows', 'POST'] as const
}

export function getPostWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workflows.post>[0]
      options?: Parameters<typeof client.workflows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workflows.post>[0]
            options?: Parameters<typeof client.workflows.post>[1]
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
    const mutationDefaults = getPostWorkflowsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkflowsTriggersQueryKey() {
  return ['workflows', '/workflows/triggers'] as const
}

export function getWorkflowsTriggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.workflows.triggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.triggers.get>>['error'], null>,
>(options?: Parameters<typeof client.workflows.triggers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.triggers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsTriggersQueryKey>
  >({
    queryKey: getWorkflowsTriggersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.triggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflowsTriggers<
  TData = Extract<
    Awaited<ReturnType<typeof client.workflows.triggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.triggers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.workflows.triggers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsTriggersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.triggers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowsTriggersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWorkflowsIdQueryKey(params: Parameters<typeof client.workflows>[0]) {
  return ['workflows', '/workflows/{id}', params] as const
}

export function getWorkflowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsIdQueryKey>
  >({
    queryKey: getWorkflowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutWorkflowsIdMutationKey() {
  return ['workflows', '/workflows/{id}', 'PUT'] as const
}

export function getPutWorkflowsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkflowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkflowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['put']>[1]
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
    const mutationDefaults = getPutWorkflowsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWorkflowsIdMutationKey() {
  return ['workflows', '/workflows/{id}', 'DELETE'] as const
}

export function getDeleteWorkflowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkflowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkflowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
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
    const mutationDefaults = getDeleteWorkflowsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkflowsIdLogsQueryKey(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows/{id}/logs', params, keyArgs] as const
}

export function getWorkflowsIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsIdLogsQueryKey>
  >({
    queryKey: getWorkflowsIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflowsIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsIdLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowsIdLogsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getWorkflowsIdShareQueryKey(params: Parameters<typeof client.workflows>[0]) {
  return ['workflows', '/workflows/{id}/share', params] as const
}

export function getWorkflowsIdShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['share']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsIdShareQueryKey>
  >({
    queryKey: getWorkflowsIdShareQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .share.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkflowsIdShare<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowsIdShareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['share']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowsIdShareQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
