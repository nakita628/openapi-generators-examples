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

export function getActivitiesQueryOptions(options: Parameters<typeof client.activities.get>[0]) {
  return {
    queryKey: getActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActivities<
  TData = Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.activities.get>>, { error: null }>['data'],
          ReturnType<typeof getActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.activities.get({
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

export function usePostActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.activities.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.activities.post>[0]
            options?: Parameters<typeof client.activities.post>[1]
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
  const mutationDefaults = getPostActivitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActivitiesStatisticsQueryKey(
  options: Parameters<typeof client.activities.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activities', '/activities/statistics', keyArgs] as const
}

export function getActivitiesStatisticsQueryOptions(
  options: Parameters<typeof client.activities.statistics.get>[0],
) {
  return {
    queryKey: getActivitiesStatisticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.activities.statistics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActivitiesStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.activities.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activities.statistics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.activities.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.activities.statistics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActivitiesStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activities.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActivitiesStatisticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.activities.statistics.get({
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

export function getDeleteActivitiesIdMutationKey() {
  return ['activities', '/activities/{id}', 'DELETE'] as const
}

export function getDeleteActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>) {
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
      const { data, error } = await client.activities(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.activities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteActivitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAdminAuthUnlinkAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.auth)['unlink-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminAuthUnlinkAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminConfigQueryKey() {
  return ['admin', '/admin/config'] as const
}

export function getAdminConfigQueryOptions(
  options?: Parameters<typeof client.admin.config.get>[0],
) {
  return {
    queryKey: getAdminConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminConfig<
  TData = Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.config.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.config.get({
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

export function usePutAdminConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.config.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.config.put>[0]
            options?: Parameters<typeof client.admin.config.put>[1]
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
  const mutationDefaults = getPutAdminConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminConfigDefaultsQueryKey() {
  return ['admin', '/admin/config/defaults'] as const
}

export function getAdminConfigDefaultsQueryOptions(
  options?: Parameters<typeof client.admin.config.defaults.get>[0],
) {
  return {
    queryKey: getAdminConfigDefaultsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.config.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminConfigDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.config.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.defaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.config.defaults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.config.defaults.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminConfigDefaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.config.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminConfigDefaultsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.config.defaults.get({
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

export function getAdminConfigStorageTemplateQueryKey() {
  return ['admin', '/admin/config/storage-template'] as const
}

export function getAdminConfigStorageTemplateQueryOptions(
  options?: Parameters<(typeof client.admin.config)['storage-template']['get']>[0],
) {
  return {
    queryKey: getAdminConfigStorageTemplateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.config['storage-template'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminConfigStorageTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.admin.config)['storage-template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminConfigStorageTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.config)['storage-template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminConfigStorageTemplateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.config['storage-template'].get({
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

export function usePostAdminConfigStorageTemplatePreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin.config)['storage-template']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConfigStorageTemplatePreviewMutationOptions<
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

export function getAdminDatabaseBackupsQueryKey() {
  return ['admin', '/admin/database-backups'] as const
}

export function getAdminDatabaseBackupsQueryOptions(
  options?: Parameters<(typeof client.admin)['database-backups']['get']>[0],
) {
  return {
    queryKey: getAdminDatabaseBackupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin['database-backups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminDatabaseBackups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.admin)['database-backups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDatabaseBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['database-backups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminDatabaseBackupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin['database-backups'].get({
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

export function useDeleteAdminDatabaseBackups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminDatabaseBackupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAdminDatabaseBackupsStartRestore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.admin)['database-backups']['start-restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDatabaseBackupsStartRestoreMutationOptions<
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

export function usePostAdminDatabaseBackupsUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['database-backups']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDatabaseBackupsUploadMutationOptions<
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

export function getAdminDatabaseBackupsFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.admin)['database-backups']>[0]>,
) {
  return ['admin', '/admin/database-backups/{filename}', toValue(params)] as const
}

export function getAdminDatabaseBackupsFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.admin)['database-backups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.admin)['database-backups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminDatabaseBackupsFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin['database-backups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminDatabaseBackupsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.admin)['database-backups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.admin)['database-backups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminDatabaseBackupsFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['database-backups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminDatabaseBackupsFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin['database-backups'](toValue(params)).get({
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

export function getAdminIntegrityReportQueryKey(
  options: Parameters<typeof client.admin.integrity.report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/integrity/report', keyArgs] as const
}

export function getAdminIntegrityReportQueryOptions(
  options: Parameters<typeof client.admin.integrity.report.get>[0],
) {
  return {
    queryKey: getAdminIntegrityReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.integrity.report.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminIntegrityReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.integrity.report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.integrity.report.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.integrity.report.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.integrity.report.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIntegrityReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.admin.integrity.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminIntegrityReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.integrity.report.get({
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

export function getDeleteAdminIntegrityReportIdMutationKey() {
  return ['admin', '/admin/integrity/report/{id}', 'DELETE'] as const
}

export function getDeleteAdminIntegrityReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>) {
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
      const { data, error } = await client.admin.integrity
        .report(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminIntegrityReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminIntegrityReportIdMutationOptions<TError, TOnMutateResult>(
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

export function getAdminIntegrityReportIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
) {
  return ['admin', '/admin/integrity/report/{id}/file', toValue(params)] as const
}

export function getAdminIntegrityReportIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.integrity.report>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminIntegrityReportIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.integrity
        .report(toValue(params))
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminIntegrityReportIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIntegrityReportIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.integrity.report>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminIntegrityReportIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.integrity
          .report(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminIntegrityReportTypeCsvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
) {
  return ['admin', '/admin/integrity/report/{type}/csv', toValue(params)] as const
}

export function getAdminIntegrityReportTypeCsvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.integrity.report>['csv']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminIntegrityReportTypeCsvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.integrity
        .report(toValue(params))
        .csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminIntegrityReportTypeCsv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.integrity.report>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.integrity.report>['csv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIntegrityReportTypeCsvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.integrity.report>['csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminIntegrityReportTypeCsvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.integrity
          .report(toValue(params))
          .csv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminIntegritySummaryQueryKey() {
  return ['admin', '/admin/integrity/summary'] as const
}

export function getAdminIntegritySummaryQueryOptions(
  options?: Parameters<typeof client.admin.integrity.summary.get>[0],
) {
  return {
    queryKey: getAdminIntegritySummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.integrity.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminIntegritySummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.integrity.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.integrity.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminIntegritySummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.integrity.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminIntegritySummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.integrity.summary.get({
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

export function usePostAdminMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminMaintenanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminMaintenanceDetectInstallQueryKey() {
  return ['admin', '/admin/maintenance/detect-install'] as const
}

export function getAdminMaintenanceDetectInstallQueryOptions(
  options?: Parameters<(typeof client.admin.maintenance)['detect-install']['get']>[0],
) {
  return {
    queryKey: getAdminMaintenanceDetectInstallQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.maintenance['detect-install'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminMaintenanceDetectInstall<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.admin.maintenance)['detect-install']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminMaintenanceDetectInstallQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.maintenance)['detect-install']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminMaintenanceDetectInstallQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.maintenance['detect-install'].get({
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

export function usePostAdminMaintenanceLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminMaintenanceLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminMaintenanceStatusQueryKey() {
  return ['admin', '/admin/maintenance/status'] as const
}

export function getAdminMaintenanceStatusQueryOptions(
  options?: Parameters<typeof client.admin.maintenance.status.get>[0],
) {
  return {
    queryKey: getAdminMaintenanceStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.maintenance.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminMaintenanceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.maintenance.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.maintenance.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminMaintenanceStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.maintenance.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminMaintenanceStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.maintenance.status.get({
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

export function usePostAdminNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.notifications.templates>[0]>) {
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
      const { data, error } = await client.admin.notifications
        .templates(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminNotificationsTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.notifications.templates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.notifications.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminNotificationsTemplatesNameMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.notifications.templates>[0]>) {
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
        .templates(toValue(params))
        .preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminNotificationsTemplatesNamePreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.notifications.templates>['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.notifications.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminNotificationsTemplatesNamePreviewMutationOptions<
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

export function usePostAdminNotificationsTestEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.notifications)['test-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminNotificationsTestEmailMutationOptions<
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

export function getAdminUsersQueryKey(options?: Parameters<typeof client.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users', keyArgs] as const
}

export function getAdminUsersQueryOptions(options?: Parameters<typeof client.admin.users.get>[0]) {
  return {
    queryKey: getAdminUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.users.get({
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

export function usePostAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.users.post>[0]
            options?: Parameters<typeof client.admin.users.post>[1]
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
  const mutationDefaults = getPostAdminUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
) {
  return ['admin', '/admin/users/{id}', toValue(params)] as const
}

export function getAdminUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>) {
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
      const { data, error } = await client.admin.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>) {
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
      const { data, error } = await client.admin.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminUsersIdCalendarHeatmapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/{id}/calendar-heatmap', toValue(params), keyArgs] as const
}

export function getAdminUsersIdCalendarHeatmapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminUsersIdCalendarHeatmapQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        ['calendar-heatmap'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsersIdCalendarHeatmap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminUsersIdCalendarHeatmapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['calendar-heatmap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminUsersIdCalendarHeatmapQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .users(toValue(params))
          ['calendar-heatmap'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminUsersIdPreferencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
) {
  return ['admin', '/admin/users/{id}/preferences', toValue(params)] as const
}

export function getAdminUsersIdPreferencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['preferences']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminUsersIdPreferencesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        .preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsersIdPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminUsersIdPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminUsersIdPreferencesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .users(toValue(params))
          .preferences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>) {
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
      const { data, error } = await client.admin
        .users(toValue(params))
        .preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdPreferencesMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminUsersIdRestoreMutationKey() {
  return ['admin', '/admin/users/{id}/restore', 'POST'] as const
}

export function getPostAdminUsersIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>) {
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
      const { data, error } = await client.admin.users(toValue(params)).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersIdRestoreMutationOptions<TError, TOnMutateResult>(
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

export function getAdminUsersIdSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
) {
  return ['admin', '/admin/users/{id}/sessions', toValue(params)] as const
}

export function getAdminUsersIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminUsersIdSessionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsersIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminUsersIdSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminUsersIdSessionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .users(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminUsersIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users/{id}/statistics', toValue(params), keyArgs] as const
}

export function getAdminUsersIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminUsersIdStatisticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsersIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminUsersIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminUsersIdStatisticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .users(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAlbumsQueryKey(options?: Parameters<typeof client.albums.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['albums', '/albums', keyArgs] as const
}

export function getAlbumsQueryOptions(options?: Parameters<typeof client.albums.get>[0]) {
  return {
    queryKey: getAlbumsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.albums.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlbums<
  TData = Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.albums.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.albums.get>>, { error: null }>['data'],
          ReturnType<typeof getAlbumsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.albums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlbumsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.albums.get({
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

export function usePostAlbums<
  TError = Exclude<Awaited<ReturnType<typeof client.albums.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.albums.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.albums.post>[0]
            options?: Parameters<typeof client.albums.post>[1]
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
  const mutationDefaults = getPostAlbumsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutAlbumsAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.albums.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.albums.assets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.albums.assets.put>[0]
            options?: Parameters<typeof client.albums.assets.put>[1]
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
  const mutationDefaults = getPutAlbumsAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlbumsStatisticsQueryKey() {
  return ['albums', '/albums/statistics'] as const
}

export function getAlbumsStatisticsQueryOptions(
  options?: Parameters<typeof client.albums.statistics.get>[0],
) {
  return {
    queryKey: getAlbumsStatisticsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.albums.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlbumsStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.albums.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.albums.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.albums.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.albums.statistics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlbumsStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.albums.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlbumsStatisticsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.albums.statistics.get({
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

export function getAlbumsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: Parameters<ReturnType<typeof client.albums>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['albums', '/albums/{id}', toValue(params), keyArgs] as const
}

export function getAlbumsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: Parameters<ReturnType<typeof client.albums>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlbumsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .albums(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlbumsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlbumsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.albums>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlbumsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .albums(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAlbumsIdMutationKey() {
  return ['albums', '/albums/{id}', 'DELETE'] as const
}

export function getDeleteAlbumsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>) {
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
      const { data, error } = await client.albums(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAlbumsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAlbumsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAlbumsIdMutationKey() {
  return ['albums', '/albums/{id}', 'PATCH'] as const
}

export function getPatchAlbumsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>) {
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
      const { data, error } = await client.albums(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAlbumsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.albums>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAlbumsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>) {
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
      const { data, error } = await client.albums(toValue(params)).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAlbumsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAlbumsIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>) {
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
      const { data, error } = await client.albums(toValue(params)).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAlbumsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAlbumsIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlbumsIdMapMarkersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: Parameters<ReturnType<typeof client.albums>['map-markers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['albums', '/albums/{id}/map-markers', toValue(params), keyArgs] as const
}

export function getAlbumsIdMapMarkersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: Parameters<ReturnType<typeof client.albums>['map-markers']['get']>[0],
) {
  return {
    queryKey: computed(() => getAlbumsIdMapMarkersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .albums(toValue(params))
        ['map-markers'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlbumsIdMapMarkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.albums>['map-markers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlbumsIdMapMarkersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.albums>['map-markers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlbumsIdMapMarkersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .albums(toValue(params))
          ['map-markers'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.albums>['user']>[0]>,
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
      const { data, error } = await client
        .albums(toValue(params))
        .user(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAlbumsIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.albums>['user']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAlbumsIdUserUserIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.albums>['user']>[0]>,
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
      const { data, error } = await client
        .albums(toValue(params))
        .user(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAlbumsIdUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.albums>['user']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.albums>['user']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAlbumsIdUserUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutAlbumsIdUsersMutationKey() {
  return ['albums', '/albums/{id}/users', 'PUT'] as const
}

export function getPutAlbumsIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>) {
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
      const { data, error } = await client.albums(toValue(params)).users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAlbumsIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.albums>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.albums>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAlbumsIdUsersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysQueryKey() {
  return ['api-keys', '/api-keys'] as const
}

export function getApiKeysQueryOptions(
  options?: Parameters<(typeof client)['api-keys']['get']>[0],
) {
  return {
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          ReturnType<typeof getApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'].get({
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

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysMeQueryKey() {
  return ['api-keys', '/api-keys/me'] as const
}

export function getApiKeysMeQueryOptions(
  options?: Parameters<(typeof client)['api-keys']['me']['get']>[0],
) {
  return {
    queryKey: getApiKeysMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'].me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeysMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['me']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiKeysMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'].me.get({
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

export function getApiKeysIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
) {
  return ['api-keys', '/api-keys/{id}', toValue(params)] as const
}

export function getApiKeysIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiKeysIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiKeysIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiKeysIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'](toValue(params)).get({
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

export function getPutApiKeysIdMutationKey() {
  return ['api-keys', '/api-keys/{id}', 'PUT'] as const
}

export function getPutApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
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
      const { data, error } = await client['api-keys'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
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
      const { data, error } = await client['api-keys'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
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
      const { data, error } = await client['api-keys'](toValue(params)).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeysIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysIdRotateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetFilesQueryKey(
  options: Parameters<(typeof client)['asset-files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset-files', '/asset-files', keyArgs] as const
}

export function getAssetFilesQueryOptions(
  options: Parameters<(typeof client)['asset-files']['get']>[0],
) {
  return {
    queryKey: getAssetFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['asset-files'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssetFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['asset-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['asset-files']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['asset-files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['asset-files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['asset-files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssetFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['asset-files'].get({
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

export function getAssetFilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
) {
  return ['asset-files', '/asset-files/{id}', toValue(params)] as const
}

export function getAssetFilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['asset-files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetFilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['asset-files'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssetFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetFilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetFilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['asset-files'](toValue(params)).get({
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

export function getDeleteAssetFilesIdMutationKey() {
  return ['asset-files', '/asset-files/{id}', 'DELETE'] as const
}

export function getDeleteAssetFilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>) {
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
      const { data, error } = await client['asset-files'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetFilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetFilesIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
) {
  return ['asset-files', '/asset-files/{id}/download', toValue(params)] as const
}

export function getAssetFilesIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['asset-files']>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetFilesIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['asset-files'](toValue(params)).download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssetFilesIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['asset-files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['asset-files']>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetFilesIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['asset-files']>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetFilesIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['asset-files'](toValue(params)).download.get({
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

export function usePutAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.put>[0]
            options?: Parameters<typeof client.assets.put>[1]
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
  const mutationDefaults = getPutAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.post>[0]
            options?: Parameters<typeof client.assets.post>[1]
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
  const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.delete>[0]
            options?: Parameters<typeof client.assets.delete>[1]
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
  const mutationDefaults = getDeleteAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAssetsBulkUploadCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.assets)['bulk-upload-check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetsBulkUploadCheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutAssetsCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.copy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.copy.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.copy.put>[0]
            options?: Parameters<typeof client.assets.copy.put>[1]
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
  const mutationDefaults = getPutAssetsCopyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAssetsJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.jobs.post>[0]
            options?: Parameters<typeof client.assets.jobs.post>[1]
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
  const mutationDefaults = getPostAssetsJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutAssetsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.metadata.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assets.metadata.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assets.metadata.put>[0]
            options?: Parameters<typeof client.assets.metadata.put>[1]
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
  const mutationDefaults = getPutAssetsMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAssetsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.metadata.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsStatisticsQueryKey(
  options?: Parameters<typeof client.assets.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/statistics', keyArgs] as const
}

export function getAssetsStatisticsQueryOptions(
  options?: Parameters<typeof client.assets.statistics.get>[0],
) {
  return {
    queryKey: getAssetsStatisticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assets.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.assets.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.assets.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.assets.statistics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssetsStatisticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assets.statistics.get({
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

export function getAssetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}', toValue(params), keyArgs] as const
}

export function getAssetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAssetsIdMutationKey() {
  return ['assets', '/assets/{id}', 'PUT'] as const
}

export function getPutAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>) {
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
      const { data, error } = await client.assets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsIdEditsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
) {
  return ['assets', '/assets/{id}/edits', toValue(params)] as const
}

export function getAssetsIdEditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['edits']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdEditsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .edits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdEdits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdEditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['edits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdEditsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .edits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>) {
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
      const { data, error } = await client.assets(toValue(params)).edits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssetsIdEdits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAssetsIdEditsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>) {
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
      const { data, error } = await client.assets(toValue(params)).edits.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsIdEdits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['edits']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsIdEditsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
) {
  return ['assets', '/assets/{id}/metadata', toValue(params)] as const
}

export function getAssetsIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>) {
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
      const { data, error } = await client.assets(toValue(params)).metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssetsIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['metadata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAssetsIdMetadataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsIdMetadataKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['metadata']>[0]>,
) {
  return ['assets', '/assets/{id}/metadata/{key}', toValue(params), toValue(params2)] as const
}

export function getAssetsIdMetadataKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['metadata']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdMetadataKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .metadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdMetadataKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['metadata']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdMetadataKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.assets>['metadata']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdMetadataKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .metadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['metadata']>[0]>,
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
      const { data, error } = await client
        .assets(toValue(params))
        .metadata(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assets>['metadata']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['metadata']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsIdMetadataKeyMutationOptions<TError, TOnMutateResult>(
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

export function getAssetsIdOcrQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
) {
  return ['assets', '/assets/{id}/ocr', toValue(params)] as const
}

export function getAssetsIdOcrQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['ocr']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdOcrQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .ocr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdOcr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['ocr']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdOcrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['ocr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdOcrQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .ocr.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsIdOriginalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['original']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/original', toValue(params), keyArgs] as const
}

export function getAssetsIdOriginalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['original']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdOriginalQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .original.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdOriginal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['original']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdOriginalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['original']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdOriginalQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .original.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsIdThumbnailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['thumbnail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/thumbnail', toValue(params), keyArgs] as const
}

export function getAssetsIdThumbnailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['thumbnail']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdThumbnailQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['thumbnail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdThumbnailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdThumbnailQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .thumbnail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsIdVideoPlaybackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['video']['playback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/video/playback', toValue(params), keyArgs] as const
}

export function getAssetsIdVideoPlaybackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['video']['playback']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdVideoPlaybackQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .video.playback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdVideoPlayback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['video']['playback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdVideoPlaybackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['video']['playback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdVideoPlaybackQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .video.playback.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsIdVideoStreamMainM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}/video/stream/main.m3u8', toValue(params), keyArgs] as const
}

export function getAssetsIdVideoStreamMainM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdVideoStreamMainM3u8QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .video.stream['main.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdVideoStreamMainM3u8<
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdVideoStreamMainM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['video']['stream']['main.m3u8']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdVideoStreamMainM3u8QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .video.stream['main.m3u8'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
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
        .assets(toValue(params))
        .video.stream(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsIdVideoStreamSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsIdVideoStreamSessionIdMutationOptions<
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

export function getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assets>['video']['stream']>
    >['playlist.m3u8']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .video.stream(toValue(params2))(toValue(params3))
        ['playlist.m3u8'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8<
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assets>['video']['stream']>
      >['playlist.m3u8']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8QueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .video.stream(toValue(params2))(toValue(params3))
          ['playlist.m3u8'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assets',
    '/assets/{id}/video/stream/{sessionId}/{variantIndex}/{filename}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .video.stream(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsIdVideoStreamSessionIdVariantIndexFilename<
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
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assets>['video']['stream']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.assets>['video']['stream']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssetsIdVideoStreamSessionIdVariantIndexFilenameQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .video.stream(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostAuthAdminSignUp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['admin-sign-up']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAdminSignUpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthChangePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthCode<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.code.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.code.post>[0]
            options?: Parameters<typeof client.auth.code.post>[1]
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
  const mutationDefaults = getPostAuthCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.exchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.exchange.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.exchange.post>[0]
            options?: Parameters<typeof client.auth.exchange.post>[1]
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
  const mutationDefaults = getPostAuthExchangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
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
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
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

export function usePutAuthPinCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthPinCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthPinCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthPinCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteAuthPinCode<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['pin-code']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthPinCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthSessionLock<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.lock.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthSessionLockMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthSessionUnlock<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.unlock.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthSessionUnlockMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthStatusQueryKey() {
  return ['auth', '/auth/status'] as const
}

export function getAuthStatusQueryOptions(options?: Parameters<typeof client.auth.status.get>[0]) {
  return {
    queryKey: getAuthStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthStatus<
  TData = Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.status.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.status.get({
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

export function usePostAuthValidateToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validateToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthValidateTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClusterGroupsRequestsQueryKey() {
  return ['cluster-groups', '/cluster-groups/requests'] as const
}

export function getClusterGroupsRequestsQueryOptions(
  options?: Parameters<(typeof client)['cluster-groups']['requests']['get']>[0],
) {
  return {
    queryKey: getClusterGroupsRequestsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['cluster-groups'].requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClusterGroupsRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['cluster-groups']['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClusterGroupsRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cluster-groups']['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClusterGroupsRequestsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['cluster-groups'].requests.get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']['requests']>[0]>) {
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
      const { data, error } = await client['cluster-groups']
        .requests(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClusterGroupsRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']['requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClusterGroupsRequestsIdMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']['requests']>[0]>) {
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
        .requests(toValue(params))
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterGroupsRequestsIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']['requests']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']['requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterGroupsRequestsIdAcceptMutationOptions<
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

export function getPostClusterGroupsIdLeaveMutationKey() {
  return ['cluster-groups', '/cluster-groups/{id}/leave', 'POST'] as const
}

export function getPostClusterGroupsIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>) {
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
      const { data, error } = await client['cluster-groups'](toValue(params)).leave.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterGroupsIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterGroupsIdLeaveMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>) {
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
      const { data, error } = await client['cluster-groups'](toValue(params))[
        'regenerate-people'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterGroupsIdRegeneratePeople<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cluster-groups']>['regenerate-people']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterGroupsIdRegeneratePeopleMutationOptions<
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

export function getClusterGroupsIdRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
) {
  return ['cluster-groups', '/cluster-groups/{id}/requests', toValue(params)] as const
}

export function getClusterGroupsIdRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getClusterGroupsIdRequestsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['cluster-groups'](toValue(params)).requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClusterGroupsIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClusterGroupsIdRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClusterGroupsIdRequestsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['cluster-groups'](toValue(params)).requests.get({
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

export function getPutClusterGroupsIdRequestsMutationKey() {
  return ['cluster-groups', '/cluster-groups/{id}/requests', 'PUT'] as const
}

export function getPutClusterGroupsIdRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>) {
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
      const { data, error } = await client['cluster-groups'](toValue(params)).requests.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutClusterGroupsIdRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['requests']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClusterGroupsIdRequestsMutationOptions<TError, TOnMutateResult>(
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

export function getClusterGroupsIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
) {
  return ['cluster-groups', '/cluster-groups/{id}/users', toValue(params)] as const
}

export function getClusterGroupsIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getClusterGroupsIdUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['cluster-groups'](toValue(params)).users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClusterGroupsIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-groups']>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClusterGroupsIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['cluster-groups']>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClusterGroupsIdUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['cluster-groups'](toValue(params)).users.get({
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

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getConfigDefaultsQueryKey() {
  return ['config', '/config/defaults'] as const
}

export function getConfigDefaultsQueryOptions(
  options?: Parameters<typeof client.config.defaults.get>[0],
) {
  return {
    queryKey: getConfigDefaultsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfigDefaults<
  TData = Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.defaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.defaults.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigDefaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigDefaultsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.defaults.get({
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

export function usePostDownloadArchive<
  TError = Exclude<Awaited<ReturnType<typeof client.download.archive.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDownloadArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostDownloadInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.download.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.download.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.download.info.post>[0]
            options?: Parameters<typeof client.download.info.post>[1]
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
  const mutationDefaults = getPostDownloadInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDuplicatesQueryKey() {
  return ['duplicates', '/duplicates'] as const
}

export function getDuplicatesQueryOptions(options?: Parameters<typeof client.duplicates.get>[0]) {
  return {
    queryKey: getDuplicatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.duplicates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDuplicates<
  TData = Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.duplicates.get>>, { error: null }>['data'],
          ReturnType<typeof getDuplicatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.duplicates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDuplicatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.duplicates.get({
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

export function useDeleteDuplicates<
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.duplicates.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.duplicates.delete>[0]
            options?: Parameters<typeof client.duplicates.delete>[1]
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
  const mutationDefaults = getDeleteDuplicatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostDuplicatesResolve<
  TError = Exclude<Awaited<ReturnType<typeof client.duplicates.resolve.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDuplicatesResolveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.duplicates>[0]>) {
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
      const { data, error } = await client.duplicates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDuplicatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.duplicates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.duplicates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDuplicatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFacesQueryKey(options: Parameters<typeof client.faces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['faces', '/faces', keyArgs] as const
}

export function getFacesQueryOptions(options: Parameters<typeof client.faces.get>[0]) {
  return {
    queryKey: getFacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.faces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFaces<
  TData = Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faces.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
          ReturnType<typeof getFacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.faces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.faces.get({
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

export function usePostFaces<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faces.post>[0]
            options?: Parameters<typeof client.faces.post>[1]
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
  const mutationDefaults = getPostFacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFacesIdMutationKey() {
  return ['faces', '/faces/{id}', 'PUT'] as const
}

export function getPutFacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFacesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFacesIdMutationKey() {
  return ['faces', '/faces/{id}', 'DELETE'] as const
}

export function getDeleteFacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFacesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobsQueryKey() {
  return ['jobs', '/jobs'] as const
}

export function getJobsQueryOptions(options?: Parameters<typeof client.jobs.get>[0]) {
  return {
    queryKey: getJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs.get({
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

export function usePostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jobs.post>[0]
            options?: Parameters<typeof client.jobs.post>[1]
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
  const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutJobsNameMutationKey() {
  return ['jobs', '/jobs/{name}', 'PUT'] as const
}

export function getPutJobsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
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
      const { data, error } = await client.jobs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLibrariesQueryKey() {
  return ['libraries', '/libraries'] as const
}

export function getLibrariesQueryOptions(options?: Parameters<typeof client.libraries.get>[0]) {
  return {
    queryKey: getLibrariesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.libraries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLibraries<
  TData = Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.libraries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.libraries.get>>, { error: null }>['data'],
          ReturnType<typeof getLibrariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.libraries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLibrariesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.libraries.get({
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

export function usePostLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.libraries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.libraries.post>[0]
            options?: Parameters<typeof client.libraries.post>[1]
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
  const mutationDefaults = getPostLibrariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLibrariesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
) {
  return ['libraries', '/libraries/{id}', toValue(params)] as const
}

export function getLibrariesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.libraries>['get']>[0],
) {
  return {
    queryKey: computed(() => getLibrariesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .libraries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLibrariesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLibrariesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.libraries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLibrariesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .libraries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLibrariesIdMutationKey() {
  return ['libraries', '/libraries/{id}', 'PUT'] as const
}

export function getPutLibrariesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>) {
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
      const { data, error } = await client.libraries(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLibrariesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.libraries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLibrariesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>) {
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
      const { data, error } = await client.libraries(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLibrariesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>) {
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
      const { data, error } = await client.libraries(toValue(params)).scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLibrariesIdScan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibrariesIdScanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLibrariesIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
) {
  return ['libraries', '/libraries/{id}/statistics', toValue(params)] as const
}

export function getLibrariesIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: Parameters<ReturnType<typeof client.libraries>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getLibrariesIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .libraries(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLibrariesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.libraries>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLibrariesIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.libraries>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLibrariesIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .libraries(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>) {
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
      const { data, error } = await client.libraries(toValue(params)).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLibrariesIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.libraries>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.libraries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLibrariesIdValidateMutationOptions<TError, TOnMutateResult>(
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

export function getMapMarkersQueryKey(options?: Parameters<typeof client.map.markers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/markers', keyArgs] as const
}

export function getMapMarkersQueryOptions(options?: Parameters<typeof client.map.markers.get>[0]) {
  return {
    queryKey: getMapMarkersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.map.markers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMapMarkers<
  TData = Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.map.markers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.map.markers.get>>, { error: null }>['data'],
          ReturnType<typeof getMapMarkersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.map.markers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMapMarkersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.map.markers.get({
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

export function getMapReverseGeocodeQueryKey(
  options: Parameters<(typeof client.map)['reverse-geocode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map/reverse-geocode', keyArgs] as const
}

export function getMapReverseGeocodeQueryOptions(
  options: Parameters<(typeof client.map)['reverse-geocode']['get']>[0],
) {
  return {
    queryKey: getMapReverseGeocodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.map['reverse-geocode'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMapReverseGeocode<
  TData = Extract<
    Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.map)['reverse-geocode']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapReverseGeocodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.map)['reverse-geocode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMapReverseGeocodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.map['reverse-geocode'].get({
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

export function getMemoriesQueryKey(options?: Parameters<typeof client.memories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memories', '/memories', keyArgs] as const
}

export function getMemoriesQueryOptions(options?: Parameters<typeof client.memories.get>[0]) {
  return {
    queryKey: getMemoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.memories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMemories<
  TData = Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.memories.get>>, { error: null }>['data'],
          ReturnType<typeof getMemoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMemoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.memories.get({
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

export function usePostMemories<
  TError = Exclude<Awaited<ReturnType<typeof client.memories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.memories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.memories.post>[0]
            options?: Parameters<typeof client.memories.post>[1]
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
  const mutationDefaults = getPostMemoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMemoriesStatisticsQueryKey(
  options?: Parameters<typeof client.memories.statistics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memories', '/memories/statistics', keyArgs] as const
}

export function getMemoriesStatisticsQueryOptions(
  options?: Parameters<typeof client.memories.statistics.get>[0],
) {
  return {
    queryKey: getMemoriesStatisticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.memories.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMemoriesStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.memories.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memories.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.memories.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.memories.statistics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemoriesStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memories.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMemoriesStatisticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.memories.statistics.get({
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

export function getMemoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
) {
  return ['memories', '/memories/{id}', toValue(params)] as const
}

export function getMemoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
  options?: Parameters<ReturnType<typeof client.memories>['get']>[0],
) {
  return {
    queryKey: computed(() => getMemoriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .memories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMemoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.memories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMemoriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .memories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMemoriesIdMutationKey() {
  return ['memories', '/memories/{id}', 'PUT'] as const
}

export function getPutMemoriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>) {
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
      const { data, error } = await client.memories(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMemoriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.memories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMemoriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>) {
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
      const { data, error } = await client.memories(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMemoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMemoriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>) {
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
      const { data, error } = await client.memories(toValue(params)).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMemoriesIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMemoriesIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>) {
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
      const { data, error } = await client.memories(toValue(params)).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMemoriesIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memories>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMemoriesIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions(
  options?: Parameters<typeof client.notifications.get>[0],
) {
  return {
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          ReturnType<typeof getNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.get({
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

export function usePutNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.put>[0]
            options?: Parameters<typeof client.notifications.put>[1]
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
  const mutationDefaults = getPutNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.delete>[0]
            options?: Parameters<typeof client.notifications.delete>[1]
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
  const mutationDefaults = getDeleteNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
) {
  return ['notifications', '/notifications/{id}', toValue(params)] as const
}

export function getNotificationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notifications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>) {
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
      const { data, error } = await client.notifications(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>) {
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
      const { data, error } = await client.notifications(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.authorize.post>[0]
            options?: Parameters<typeof client.oauth.authorize.post>[1]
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
  const mutationDefaults = getPostOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOauthBackchannelLogout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['backchannel-logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthBackchannelLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOauthCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.callback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.callback.post>[0]
            options?: Parameters<typeof client.oauth.callback.post>[1]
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
  const mutationDefaults = getPostOauthCallbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOauthLink<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.link.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.link.post>[0]
            options?: Parameters<typeof client.oauth.link.post>[1]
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
  const mutationDefaults = getPostOauthLinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthMobileRedirectQueryKey() {
  return ['oauth', '/oauth/mobile-redirect'] as const
}

export function getOauthMobileRedirectQueryOptions(
  options?: Parameters<(typeof client.oauth)['mobile-redirect']['get']>[0],
) {
  return {
    queryKey: getOauthMobileRedirectQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth['mobile-redirect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthMobileRedirect<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth)['mobile-redirect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauthMobileRedirectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth)['mobile-redirect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthMobileRedirectQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth['mobile-redirect'].get({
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

export function usePostOauthUnlink<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.unlink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.unlink.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.unlink.post>[0]
            options?: Parameters<typeof client.oauth.unlink.post>[1]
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
  const mutationDefaults = getPostOauthUnlinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPartnersQueryKey(options: Parameters<typeof client.partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partners', '/partners', keyArgs] as const
}

export function getPartnersQueryOptions(options: Parameters<typeof client.partners.get>[0]) {
  return {
    queryKey: getPartnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.partners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePartners<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
          ReturnType<typeof getPartnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.partners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPartnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.partners.get({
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

export function usePostPartners<
  TError = Exclude<Awaited<ReturnType<typeof client.partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.partners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.partners.post>[0]
            options?: Parameters<typeof client.partners.post>[1]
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
  const mutationDefaults = getPostPartnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPartnersIdMutationKey() {
  return ['partners', '/partners/{id}', 'PUT'] as const
}

export function getPutPartnersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>) {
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
      const { data, error } = await client.partners(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPartnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.partners>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPartnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>) {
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
      const { data, error } = await client.partners(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePartnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPasskeysQueryKey(options?: Parameters<typeof client.passkeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['passkeys', '/passkeys', keyArgs] as const
}

export function getPasskeysQueryOptions(options?: Parameters<typeof client.passkeys.get>[0]) {
  return {
    queryKey: getPasskeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.passkeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePasskeys<
  TData = Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.passkeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.passkeys.get>>, { error: null }>['data'],
          ReturnType<typeof getPasskeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.passkeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPasskeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.passkeys.get({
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

export function usePostPasskeysAuthenticationFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.authentication.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasskeysAuthenticationFinishMutationOptions<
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

export function usePostPasskeysAuthenticationStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.authentication.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasskeysAuthenticationStartMutationOptions<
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

export function usePostPasskeysRegistrationFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.registration.finish.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasskeysRegistrationFinishMutationOptions<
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

export function usePostPasskeysRegistrationStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.passkeys.registration.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasskeysRegistrationStartMutationOptions<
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

export function getPasskeysIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>,
) {
  return ['passkeys', '/passkeys/{id}', toValue(params)] as const
}

export function getPasskeysIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>,
  options?: Parameters<ReturnType<typeof client.passkeys>['get']>[0],
) {
  return {
    queryKey: computed(() => getPasskeysIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .passkeys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePasskeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passkeys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPasskeysIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.passkeys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPasskeysIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .passkeys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>) {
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
      const { data, error } = await client.passkeys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePasskeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.passkeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePasskeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPasskeysIdMutationKey() {
  return ['passkeys', '/passkeys/{id}', 'PATCH'] as const
}

export function getPatchPasskeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>) {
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
      const { data, error } = await client.passkeys(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPasskeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passkeys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.passkeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPasskeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions(options?: Parameters<typeof client.people.get>[0]) {
  return {
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          ReturnType<typeof getPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.people.get({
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

export function usePutPeople<
  TError = Exclude<Awaited<ReturnType<typeof client.people.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.put>[0]
            options?: Parameters<typeof client.people.put>[1]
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
  const mutationDefaults = getPutPeopleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPeople<
  TError = Exclude<Awaited<ReturnType<typeof client.people.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.post>[0]
            options?: Parameters<typeof client.people.post>[1]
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
  const mutationDefaults = getPostPeopleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeletePeople<
  TError = Exclude<Awaited<ReturnType<typeof client.people.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.delete>[0]
            options?: Parameters<typeof client.people.delete>[1]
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
  const mutationDefaults = getDeletePeopleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPeopleMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.people.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.merge.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.merge.post>[0]
            options?: Parameters<typeof client.people.merge.post>[1]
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
  const mutationDefaults = getPostPeopleMergeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeopleUsersQueryKey(options?: Parameters<typeof client.people.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people/users', keyArgs] as const
}

export function getPeopleUsersQueryOptions(
  options?: Parameters<typeof client.people.users.get>[0],
) {
  return {
    queryKey: getPeopleUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.people.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleUsers<
  TData = Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.people.users.get>>, { error: null }>['data'],
          ReturnType<typeof getPeopleUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPeopleUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.people.users.get({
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

export function usePutPeopleUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.users.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.users.put>[0]
            options?: Parameters<typeof client.people.users.put>[1]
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
  const mutationDefaults = getPutPeopleUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeletePeopleUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.people.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.people.users.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.people.users.delete>[0]
            options?: Parameters<typeof client.people.users.delete>[1]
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
  const mutationDefaults = getDeletePeopleUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeopleIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
  return ['people', '/people/{id}', toValue(params)] as const
}

export function getPeopleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPeopleIdMutationKey() {
  return ['people', '/people/{id}', 'PUT'] as const
}

export function getPutPeopleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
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
      const { data, error } = await client.people(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPeopleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPeopleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePeopleIdMutationKey() {
  return ['people', '/people/{id}', 'DELETE'] as const
}

export function getDeletePeopleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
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
      const { data, error } = await client.people(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePeopleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePeopleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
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
      const { data, error } = await client.people(toValue(params)).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPeopleIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPeopleIdMergeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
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
      const { data, error } = await client.people(toValue(params)).reassign.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPeopleIdReassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['reassign']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPeopleIdReassignMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeopleIdStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/statistics', toValue(params)] as const
}

export function getPeopleIdStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdThumbnailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/thumbnail', toValue(params)] as const
}

export function getPeopleIdThumbnailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['thumbnail']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdThumbnailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['thumbnail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdThumbnailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdThumbnailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .thumbnail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPluginsQueryKey(options?: Parameters<typeof client.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins', keyArgs] as const
}

export function getPluginsQueryOptions(options?: Parameters<typeof client.plugins.get>[0]) {
  return {
    queryKey: getPluginsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins.get({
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

export function getPluginsMethodsQueryKey(
  options?: Parameters<typeof client.plugins.methods.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins/methods', keyArgs] as const
}

export function getPluginsMethodsQueryOptions(
  options?: Parameters<typeof client.plugins.methods.get>[0],
) {
  return {
    queryKey: getPluginsMethodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsMethods<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plugins.methods.get>>, { error: null }>['data'],
          ReturnType<typeof getPluginsMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsMethodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins.methods.get({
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

export function getPluginsTemplatesQueryKey() {
  return ['plugins', '/plugins/templates'] as const
}

export function getPluginsTemplatesQueryOptions(
  options?: Parameters<typeof client.plugins.templates.get>[0],
) {
  return {
    queryKey: getPluginsTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plugins.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.plugins.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.plugins.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.plugins.templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPluginsTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plugins.templates.get({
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

export function getPluginsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
) {
  return ['plugins', '/plugins/{id}', toValue(params)] as const
}

export function getPluginsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: Parameters<ReturnType<typeof client.plugins>['get']>[0],
) {
  return {
    queryKey: computed(() => getPluginsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .plugins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePluginsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.plugins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.plugins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPluginsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPluginsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .plugins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPublicConfigQueryKey() {
  return ['public', '/public/config'] as const
}

export function getPublicConfigQueryOptions(
  options?: Parameters<typeof client.public.config.get>[0],
) {
  return {
    queryKey: getPublicConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.public.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublicConfig<
  TData = Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.public.config.get>>, { error: null }>['data'],
          ReturnType<typeof getPublicConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublicConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.public.config.get({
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

export function getPublicConfigDefaultsQueryKey() {
  return ['public', '/public/config/defaults'] as const
}

export function getPublicConfigDefaultsQueryOptions(
  options?: Parameters<typeof client.public.config.defaults.get>[0],
) {
  return {
    queryKey: getPublicConfigDefaultsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.public.config.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePublicConfigDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.public.config.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.config.defaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.public.config.defaults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.public.config.defaults.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublicConfigDefaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.config.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPublicConfigDefaultsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.public.config.defaults.get({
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

export function getQueuesQueryKey() {
  return ['queues', '/queues'] as const
}

export function getQueuesQueryOptions(options?: Parameters<typeof client.queues.get>[0]) {
  return {
    queryKey: getQueuesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueues<
  TData = Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
          ReturnType<typeof getQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueuesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.queues.get({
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

export function getQueuesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
) {
  return ['queues', '/queues/{name}', toValue(params)] as const
}

export function getQueuesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutQueuesNameMutationKey() {
  return ['queues', '/queues/{name}', 'PUT'] as const
}

export function getPutQueuesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>) {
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
      const { data, error } = await client.queues(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQueuesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQueuesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueuesNameJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{name}/jobs', toValue(params), keyArgs] as const
}

export function getQueuesNameJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesNameJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesNameJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesNameJobsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>) {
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
      const { data, error } = await client.queues(toValue(params)).jobs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQueuesNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['jobs']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteQueuesNameJobsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchCitiesQueryKey() {
  return ['search', '/search/cities'] as const
}

export function getSearchCitiesQueryOptions(
  options?: Parameters<typeof client.search.cities.get>[0],
) {
  return {
    queryKey: getSearchCitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.cities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCities<
  TData = Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.cities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.cities.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchCitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.cities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.cities.get({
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

export function getSearchExploreQueryKey() {
  return ['search', '/search/explore'] as const
}

export function getSearchExploreQueryOptions(
  options?: Parameters<typeof client.search.explore.get>[0],
) {
  return {
    queryKey: getSearchExploreQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.explore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchExplore<
  TData = Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.explore.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.explore.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchExploreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.explore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchExploreQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.explore.get({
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

export function usePostSearchLargeAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['large-assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchLargeAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSearchMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.search.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.metadata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.metadata.post>[0]
            options?: Parameters<typeof client.search.metadata.post>[1]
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
  const mutationDefaults = getPostSearchMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchPersonQueryKey(options: Parameters<typeof client.search.person.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/person', keyArgs] as const
}

export function getSearchPersonQueryOptions(
  options: Parameters<typeof client.search.person.get>[0],
) {
  return {
    queryKey: getSearchPersonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.person.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchPerson<
  TData = Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.person.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.person.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchPersonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchPersonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.person.get({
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

export function getSearchPlacesQueryKey(options: Parameters<typeof client.search.places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/places', keyArgs] as const
}

export function getSearchPlacesQueryOptions(
  options: Parameters<typeof client.search.places.get>[0],
) {
  return {
    queryKey: getSearchPlacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.places.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchPlaces<
  TData = Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.places.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.places.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchPlacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchPlacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.places.get({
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

export function usePostSearchRandom<
  TError = Exclude<Awaited<ReturnType<typeof client.search.random.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.random.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.random.post>[0]
            options?: Parameters<typeof client.search.random.post>[1]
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
  const mutationDefaults = getPostSearchRandomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSearchSmart<
  TError = Exclude<Awaited<ReturnType<typeof client.search.smart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.search.smart.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.search.smart.post>[0]
            options?: Parameters<typeof client.search.smart.post>[1]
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
  const mutationDefaults = getPostSearchSmartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSearchStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.search.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchStatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchSuggestionsQueryKey(
  options: Parameters<typeof client.search.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/suggestions', keyArgs] as const
}

export function getSearchSuggestionsQueryOptions(
  options: Parameters<typeof client.search.suggestions.get>[0],
) {
  return {
    queryKey: getSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.suggestions.get({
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

export function getServerAboutQueryKey() {
  return ['server', '/server/about'] as const
}

export function getServerAboutQueryOptions(
  options?: Parameters<typeof client.server.about.get>[0],
) {
  return {
    queryKey: getServerAboutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerAbout<
  TData = Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.about.get>>, { error: null }>['data'],
          ReturnType<typeof getServerAboutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerAboutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.about.get({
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

export function getServerApkLinksQueryKey() {
  return ['server', '/server/apk-links'] as const
}

export function getServerApkLinksQueryOptions(
  options?: Parameters<(typeof client.server)['apk-links']['get']>[0],
) {
  return {
    queryKey: getServerApkLinksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server['apk-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerApkLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.server)['apk-links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServerApkLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['apk-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerApkLinksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server['apk-links'].get({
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

export function getServerConfigQueryKey() {
  return ['server', '/server/config'] as const
}

export function getServerConfigQueryOptions(
  options?: Parameters<typeof client.server.config.get>[0],
) {
  return {
    queryKey: getServerConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerConfig<
  TData = Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.config.get>>, { error: null }>['data'],
          ReturnType<typeof getServerConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.config.get({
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

export function getServerFeaturesQueryKey() {
  return ['server', '/server/features'] as const
}

export function getServerFeaturesQueryOptions(
  options?: Parameters<typeof client.server.features.get>[0],
) {
  return {
    queryKey: getServerFeaturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.features.get>>, { error: null }>['data'],
          ReturnType<typeof getServerFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerFeaturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.features.get({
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

export function getServerLicenseQueryKey() {
  return ['server', '/server/license'] as const
}

export function getServerLicenseQueryOptions(
  options?: Parameters<typeof client.server.license.get>[0],
) {
  return {
    queryKey: getServerLicenseQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerLicense<
  TData = Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.license.get>>, { error: null }>['data'],
          ReturnType<typeof getServerLicenseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerLicenseQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.license.get({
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

export function usePutServerLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.server.license.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.server.license.put>[0]
            options?: Parameters<typeof client.server.license.put>[1]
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
  const mutationDefaults = getPutServerLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteServerLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.server.license.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServerLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServerMediaTypesQueryKey() {
  return ['server', '/server/media-types'] as const
}

export function getServerMediaTypesQueryOptions(
  options?: Parameters<(typeof client.server)['media-types']['get']>[0],
) {
  return {
    queryKey: getServerMediaTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server['media-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerMediaTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['media-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.server)['media-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServerMediaTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['media-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerMediaTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server['media-types'].get({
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

export function getServerPingQueryKey() {
  return ['server', '/server/ping'] as const
}

export function getServerPingQueryOptions(options?: Parameters<typeof client.server.ping.get>[0]) {
  return {
    queryKey: getServerPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerPing<
  TData = Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getServerPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.ping.get({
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

export function getServerStatisticsQueryKey() {
  return ['server', '/server/statistics'] as const
}

export function getServerStatisticsQueryOptions(
  options?: Parameters<typeof client.server.statistics.get>[0],
) {
  return {
    queryKey: getServerStatisticsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerStatistics<
  TData = Extract<
    Awaited<ReturnType<typeof client.server.statistics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.server.statistics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.server.statistics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServerStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerStatisticsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.statistics.get({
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

export function getServerStorageQueryKey() {
  return ['server', '/server/storage'] as const
}

export function getServerStorageQueryOptions(
  options?: Parameters<typeof client.server.storage.get>[0],
) {
  return {
    queryKey: getServerStorageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerStorage<
  TData = Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.storage.get>>, { error: null }>['data'],
          ReturnType<typeof getServerStorageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerStorageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.storage.get({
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

export function getServerVersionQueryKey() {
  return ['server', '/server/version'] as const
}

export function getServerVersionQueryOptions(
  options?: Parameters<typeof client.server.version.get>[0],
) {
  return {
    queryKey: getServerVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerVersion<
  TData = Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.version.get>>, { error: null }>['data'],
          ReturnType<typeof getServerVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.version.get({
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

export function getServerVersionCheckQueryKey() {
  return ['server', '/server/version-check'] as const
}

export function getServerVersionCheckQueryOptions(
  options?: Parameters<(typeof client.server)['version-check']['get']>[0],
) {
  return {
    queryKey: getServerVersionCheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server['version-check'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerVersionCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['version-check']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.server)['version-check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServerVersionCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['version-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerVersionCheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server['version-check'].get({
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

export function getServerVersionHistoryQueryKey() {
  return ['server', '/server/version-history'] as const
}

export function getServerVersionHistoryQueryOptions(
  options?: Parameters<(typeof client.server)['version-history']['get']>[0],
) {
  return {
    queryKey: getServerVersionHistoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server['version-history'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServerVersionHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.server)['version-history']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.server)['version-history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServerVersionHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.server)['version-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerVersionHistoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server['version-history'].get({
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

export function getSessionsQueryKey() {
  return ['sessions', '/sessions'] as const
}

export function getSessionsQueryOptions(options?: Parameters<typeof client.sessions.get>[0]) {
  return {
    queryKey: getSessionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSessions<
  TData = Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sessions.get({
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

export function usePostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sessions.post>[0]
            options?: Parameters<typeof client.sessions.post>[1]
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
  const mutationDefaults = getPostSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sessions.delete>[0]
            options?: Parameters<typeof client.sessions.delete>[1]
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
  const mutationDefaults = getDeleteSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSessionsIdMutationKey() {
  return ['sessions', '/sessions/{id}', 'PUT'] as const
}

export function getPutSessionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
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
      const { data, error } = await client.sessions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSessionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSessionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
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
      const { data, error } = await client.sessions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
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
      const { data, error } = await client.sessions(toValue(params)).lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsIdLock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['lock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsIdLockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSharedLinksQueryKey(
  options?: Parameters<(typeof client)['shared-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared-links', '/shared-links', keyArgs] as const
}

export function getSharedLinksQueryOptions(
  options?: Parameters<(typeof client)['shared-links']['get']>[0],
) {
  return {
    queryKey: getSharedLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shared-links'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-links']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shared-links'].get({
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

export function usePostSharedLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharedLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSharedLinksLogin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared-links']['login']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharedLinksLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSharedLinksMeQueryKey(
  options?: Parameters<(typeof client)['shared-links']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared-links', '/shared-links/me', keyArgs] as const
}

export function getSharedLinksMeQueryOptions(
  options?: Parameters<(typeof client)['shared-links']['me']['get']>[0],
) {
  return {
    queryKey: getSharedLinksMeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shared-links'].me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedLinksMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['shared-links']['me']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLinksMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-links']['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedLinksMeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shared-links'].me.get({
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

export function getSharedLinksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
) {
  return ['shared-links', '/shared-links/{id}', toValue(params)] as const
}

export function getSharedLinksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['shared-links']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSharedLinksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shared-links'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedLinksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedLinksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['shared-links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSharedLinksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shared-links'](toValue(params)).get({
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

export function getDeleteSharedLinksIdMutationKey() {
  return ['shared-links', '/shared-links/{id}', 'DELETE'] as const
}

export function getDeleteSharedLinksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>) {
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
      const { data, error } = await client['shared-links'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSharedLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSharedLinksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>) {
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
      const { data, error } = await client['shared-links'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSharedLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSharedLinksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>) {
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
      const { data, error } = await client['shared-links'](toValue(params)).assets.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSharedLinksIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSharedLinksIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>) {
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
      const { data, error } = await client['shared-links'](toValue(params)).assets.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSharedLinksIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['shared-links']>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shared-links']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSharedLinksIdAssetsMutationOptions<TError, TOnMutateResult>(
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

export function getStacksQueryKey(options?: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function getStacksQueryOptions(options?: Parameters<typeof client.stacks.get>[0]) {
  return {
    queryKey: getStacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          ReturnType<typeof getStacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stacks.get({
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

export function usePostStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.post>[0]
            options?: Parameters<typeof client.stacks.post>[1]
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
  const mutationDefaults = getPostStacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.delete>[0]
            options?: Parameters<typeof client.stacks.delete>[1]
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
  const mutationDefaults = getDeleteStacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStacksIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
  return ['stacks', '/stacks/{id}', toValue(params)] as const
}

export function getStacksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.stacks>['get']>[0],
) {
  return {
    queryKey: computed(() => getStacksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStacksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStacksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStacksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'PUT'] as const
}

export function getPutStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStacksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'DELETE'] as const
}

export function getDeleteStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStacksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stacks>['assets']>[0]>,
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
      const { data, error } = await client
        .stacks(toValue(params))
        .assets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStacksIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stacks>['assets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stacks>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStacksIdAssetsAssetIdMutationOptions<TError, TOnMutateResult>(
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

export function getSyncAckQueryKey() {
  return ['sync', '/sync/ack'] as const
}

export function getSyncAckQueryOptions(options?: Parameters<typeof client.sync.ack.get>[0]) {
  return {
    queryKey: getSyncAckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync.ack.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSyncAck<
  TData = Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sync.ack.get>>, { error: null }>['data'],
          ReturnType<typeof getSyncAckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.ack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSyncAckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync.ack.get({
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

export function usePostSyncAck<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ack.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.ack.post>[0]
            options?: Parameters<typeof client.sync.ack.post>[1]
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
  const mutationDefaults = getPostSyncAckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteSyncAck<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ack.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ack.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.ack.delete>[0]
            options?: Parameters<typeof client.sync.ack.delete>[1]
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
  const mutationDefaults = getDeleteSyncAckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSyncStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.stream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.stream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.stream.post>[0]
            options?: Parameters<typeof client.sync.stream.post>[1]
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
  const mutationDefaults = getPostSyncStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemConfigQueryKey() {
  return ['system-config', '/system-config'] as const
}

export function getSystemConfigQueryOptions(
  options?: Parameters<(typeof client)['system-config']['get']>[0],
) {
  return {
    queryKey: getSystemConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['system-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-config']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['system-config'].get({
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

export function usePutSystemConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['system-config']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSystemConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemConfigDefaultsQueryKey() {
  return ['system-config', '/system-config/defaults'] as const
}

export function getSystemConfigDefaultsQueryOptions(
  options?: Parameters<(typeof client)['system-config']['defaults']['get']>[0],
) {
  return {
    queryKey: getSystemConfigDefaultsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['system-config'].defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemConfigDefaults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['system-config']['defaults']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemConfigDefaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-config']['defaults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemConfigDefaultsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['system-config'].defaults.get({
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

export function getSystemConfigStorageTemplateOptionsQueryKey() {
  return ['system-config', '/system-config/storage-template-options'] as const
}

export function getSystemConfigStorageTemplateOptionsQueryOptions(
  options?: Parameters<(typeof client)['system-config']['storage-template-options']['get']>[0],
) {
  return {
    queryKey: getSystemConfigStorageTemplateOptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['system-config']['storage-template-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemConfigStorageTemplateOptions<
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
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['system-config']['storage-template-options']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['system-config']['storage-template-options']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemConfigStorageTemplateOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-config']['storage-template-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemConfigStorageTemplateOptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['system-config']['storage-template-options'].get({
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

export function getSystemMetadataAdminOnboardingQueryKey() {
  return ['system-metadata', '/system-metadata/admin-onboarding'] as const
}

export function getSystemMetadataAdminOnboardingQueryOptions(
  options?: Parameters<(typeof client)['system-metadata']['admin-onboarding']['get']>[0],
) {
  return {
    queryKey: getSystemMetadataAdminOnboardingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['system-metadata']['admin-onboarding'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemMetadataAdminOnboarding<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemMetadataAdminOnboardingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-metadata']['admin-onboarding']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemMetadataAdminOnboardingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['system-metadata']['admin-onboarding'].get({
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

export function usePostSystemMetadataAdminOnboarding<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['admin-onboarding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemMetadataAdminOnboardingMutationOptions<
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

export function getSystemMetadataReverseGeocodingStateQueryKey() {
  return ['system-metadata', '/system-metadata/reverse-geocoding-state'] as const
}

export function getSystemMetadataReverseGeocodingStateQueryOptions(
  options?: Parameters<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>[0],
) {
  return {
    queryKey: getSystemMetadataReverseGeocodingStateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['system-metadata']['reverse-geocoding-state'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemMetadataReverseGeocodingState<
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
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemMetadataReverseGeocodingStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-metadata']['reverse-geocoding-state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemMetadataReverseGeocodingStateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['system-metadata']['reverse-geocoding-state'].get({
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

export function getSystemMetadataVersionCheckStateQueryKey() {
  return ['system-metadata', '/system-metadata/version-check-state'] as const
}

export function getSystemMetadataVersionCheckStateQueryOptions(
  options?: Parameters<(typeof client)['system-metadata']['version-check-state']['get']>[0],
) {
  return {
    queryKey: getSystemMetadataVersionCheckStateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['system-metadata']['version-check-state'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemMetadataVersionCheckState<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['system-metadata']['version-check-state']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSystemMetadataVersionCheckStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['system-metadata']['version-check-state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemMetadataVersionCheckStateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['system-metadata']['version-check-state'].get({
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

export function getTagsQueryKey() {
  return ['tags', '/tags'] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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

export function usePutTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.put>[0]
            options?: Parameters<typeof client.tags.put>[1]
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
  const mutationDefaults = getPutTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutTagsAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.assets.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.assets.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.assets.put>[0]
            options?: Parameters<typeof client.tags.assets.put>[1]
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
  const mutationDefaults = getPutTagsAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return ['tags', '/tags/{id}', toValue(params)] as const
}

export function getTagsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTagsIdMutationKey() {
  return ['tags', '/tags/{id}', 'PUT'] as const
}

export function getPutTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagsIdMutationKey() {
  return ['tags', '/tags/{id}', 'DELETE'] as const
}

export function getDeleteTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsIdAssetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTimelineBucketQueryKey(
  options: Parameters<typeof client.timeline.bucket.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline/bucket', keyArgs] as const
}

export function getTimelineBucketQueryOptions(
  options: Parameters<typeof client.timeline.bucket.get>[0],
) {
  return {
    queryKey: getTimelineBucketQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timeline.bucket.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimelineBucket<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.bucket.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timeline.bucket.get>>, { error: null }>['data'],
          ReturnType<typeof getTimelineBucketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timeline.bucket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimelineBucketQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timeline.bucket.get({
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

export function getTimelineBucketsQueryKey(
  options?: Parameters<typeof client.timeline.buckets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline/buckets', keyArgs] as const
}

export function getTimelineBucketsQueryOptions(
  options?: Parameters<typeof client.timeline.buckets.get>[0],
) {
  return {
    queryKey: getTimelineBucketsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timeline.buckets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimelineBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timeline.buckets.get>>, { error: null }>['data'],
          ReturnType<typeof getTimelineBucketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimelineBucketsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timeline.buckets.get({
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

export function usePostTrashEmpty<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.empty.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.trash.empty.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.trash.empty.post>[0]
            options?: Parameters<typeof client.trash.empty.post>[1]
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
  const mutationDefaults = getPostTrashEmptyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTrashRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.trash.restore.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.trash.restore.post>[0]
            options?: Parameters<typeof client.trash.restore.post>[1]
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
  const mutationDefaults = getPostTrashRestoreMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTrashRestoreAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.trash.restore.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrashRestoreAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function usePutUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.put>[0]
            options?: Parameters<typeof client.users.me.put>[1]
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
  const mutationDefaults = getPutUsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeCalendarHeatmapQueryKey(
  options?: Parameters<(typeof client.users.me)['calendar-heatmap']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/calendar-heatmap', keyArgs] as const
}

export function getUsersMeCalendarHeatmapQueryOptions(
  options?: Parameters<(typeof client.users.me)['calendar-heatmap']['get']>[0],
) {
  return {
    queryKey: getUsersMeCalendarHeatmapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me['calendar-heatmap'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeCalendarHeatmap<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.users.me)['calendar-heatmap']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeCalendarHeatmapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users.me)['calendar-heatmap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeCalendarHeatmapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me['calendar-heatmap'].get({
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

export function getUsersMeLicenseQueryKey() {
  return ['users', '/users/me/license'] as const
}

export function getUsersMeLicenseQueryOptions(
  options?: Parameters<typeof client.users.me.license.get>[0],
) {
  return {
    queryKey: getUsersMeLicenseQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeLicense<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.license.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeLicenseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeLicenseQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.license.get({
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

export function usePutUsersMeLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.license.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.license.put>[0]
            options?: Parameters<typeof client.users.me.license.put>[1]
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
  const mutationDefaults = getPutUsersMeLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUsersMeLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.license.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeOnboardingQueryKey() {
  return ['users', '/users/me/onboarding'] as const
}

export function getUsersMeOnboardingQueryOptions(
  options?: Parameters<typeof client.users.me.onboarding.get>[0],
) {
  return {
    queryKey: getUsersMeOnboardingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.onboarding.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMeOnboarding<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.onboarding.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.onboarding.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.me.onboarding.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMeOnboardingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.onboarding.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeOnboardingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.onboarding.get({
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

export function usePutUsersMeOnboarding<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMeOnboardingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUsersMeOnboarding<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.onboarding.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeOnboardingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMePreferencesQueryKey() {
  return ['users', '/users/me/preferences'] as const
}

export function getUsersMePreferencesQueryOptions(
  options?: Parameters<typeof client.users.me.preferences.get>[0],
) {
  return {
    queryKey: getUsersMePreferencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMePreferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.preferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.preferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.me.preferences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersMePreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.preferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMePreferencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.preferences.get({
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

export function usePutUsersMePreferences<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.preferences.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMePreferencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUsersProfileImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['profile-image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersProfileImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteUsersProfileImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['profile-image']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersProfileImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return ['users', '/users/{id}', toValue(params)] as const
}

export function getUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdProfileImageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/profile-image', toValue(params)] as const
}

export function getUsersIdProfileImageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdProfileImageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['profile-image'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdProfileImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdProfileImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdProfileImageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['profile-image'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getViewFolderQueryKey(options: Parameters<typeof client.view.folder.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['view', '/view/folder', keyArgs] as const
}

export function getViewFolderQueryOptions(options: Parameters<typeof client.view.folder.get>[0]) {
  return {
    queryKey: getViewFolderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.view.folder.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useViewFolder<
  TData = Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.view.folder.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.view.folder.get>>, { error: null }>['data'],
          ReturnType<typeof getViewFolderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.view.folder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getViewFolderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.view.folder.get({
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

export function getViewFolderUniquePathsQueryKey() {
  return ['view', '/view/folder/unique-paths'] as const
}

export function getViewFolderUniquePathsQueryOptions(
  options?: Parameters<(typeof client.view.folder)['unique-paths']['get']>[0],
) {
  return {
    queryKey: getViewFolderUniquePathsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.view.folder['unique-paths'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useViewFolderUniquePaths<
  TData = Extract<
    Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.view.folder)['unique-paths']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getViewFolderUniquePathsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.view.folder)['unique-paths']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getViewFolderUniquePathsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.view.folder['unique-paths'].get({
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

export function getWorkflowsQueryKey(options?: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function getWorkflowsQueryOptions(options?: Parameters<typeof client.workflows.get>[0]) {
  return {
    queryKey: getWorkflowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
          ReturnType<typeof getWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWorkflowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.workflows.get({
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

export function usePostWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.workflows.post>[0]
            options?: Parameters<typeof client.workflows.post>[1]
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
  const mutationDefaults = getPostWorkflowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkflowsTriggersQueryKey() {
  return ['workflows', '/workflows/triggers'] as const
}

export function getWorkflowsTriggersQueryOptions(
  options?: Parameters<typeof client.workflows.triggers.get>[0],
) {
  return {
    queryKey: getWorkflowsTriggersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.workflows.triggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowsTriggers<
  TData = Extract<
    Awaited<ReturnType<typeof client.workflows.triggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.triggers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.workflows.triggers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.workflows.triggers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowsTriggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWorkflowsTriggersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.workflows.triggers.get({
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

export function getWorkflowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
) {
  return ['workflows', '/workflows/{id}', toValue(params)] as const
}

export function getWorkflowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkflowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workflows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWorkflowsIdMutationKey() {
  return ['workflows', '/workflows/{id}', 'PUT'] as const
}

export function getPutWorkflowsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>) {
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
      const { data, error } = await client.workflows(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkflowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWorkflowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>) {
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
      const { data, error } = await client.workflows(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkflowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWorkflowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkflowsIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.workflows>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows/{id}/logs', toValue(params), keyArgs] as const
}

export function getWorkflowsIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.workflows>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowsIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflows(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowsIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowsIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkflowsIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workflows(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkflowsIdShareQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
) {
  return ['workflows', '/workflows/{id}/share', toValue(params)] as const
}

export function getWorkflowsIdShareQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.workflows>['share']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowsIdShareQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflows(toValue(params))
        .share.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowsIdShare<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflows>['share']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowsIdShareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['share']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkflowsIdShareQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workflows(toValue(params))
          .share.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
