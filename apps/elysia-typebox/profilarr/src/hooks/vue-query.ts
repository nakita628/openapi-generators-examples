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

export function getAnnouncementsKey() {
  return ['announcements'] as const
}

export function getArrKey() {
  return ['arr'] as const
}

export function getBackupsKey() {
  return ['backups'] as const
}

export function getDatabasesKey() {
  return ['databases'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getOpenapiJsonKey() {
  return ['openapi.json'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getArrQueryKey() {
  return ['arr', '/arr'] as const
}

export function getArrQueryOptions(options?: Parameters<typeof client.arr.get>[0]) {
  return {
    queryKey: getArrQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.arr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArr<
  TData = Extract<Awaited<ReturnType<typeof client.arr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.arr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.arr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.arr.get>>, { error: null }>['data'],
          ReturnType<typeof getArrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.arr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArrQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.arr.get({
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

export function getDatabasesQueryKey() {
  return ['databases', '/databases'] as const
}

export function getDatabasesQueryOptions(options?: Parameters<typeof client.databases.get>[0]) {
  return {
    queryKey: getDatabasesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatabases<
  TData = Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
          ReturnType<typeof getDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatabasesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.databases.get({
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

export function getPostDatabasesMutationKey() {
  return ['databases', '/databases', 'POST'] as const
}

export function getPostDatabasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.databases.post>[0]
      options?: Parameters<typeof client.databases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.databases.post>[0]
            options?: Parameters<typeof client.databases.post>[1]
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
  const mutationDefaults = getPostDatabasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabasesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
) {
  return ['databases', '/databases/{id}', toValue(params)] as const
}

export function getDatabasesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: Parameters<ReturnType<typeof client.databases>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.databases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatabasesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDatabasesIdMutationKey() {
  return ['databases', '/databases/{id}', 'DELETE'] as const
}

export function getDeleteDatabasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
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
  const mutationDefaults = getDeleteDatabasesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDatabasesIdMutationKey() {
  return ['databases', '/databases/{id}', 'PATCH'] as const
}

export function getPatchDatabasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.databases>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.databases>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.databases>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.databases>['patch']>[1]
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
  const mutationDefaults = getPatchDatabasesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatabasesIdSyncMutationKey() {
  return ['databases', '/databases/{id}/sync', 'POST'] as const
}

export function getPostDatabasesIdSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.databases>['sync']['post']>[0]
      options?: Parameters<ReturnType<typeof client.databases>['sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesIdSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(toValue(params)).sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesIdSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['sync']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.databases>['sync']['post']>[0]
            options?: Parameters<ReturnType<typeof client.databases>['sync']['post']>[1]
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
  const mutationDefaults = getPostDatabasesIdSyncMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions(
  options?: Parameters<(typeof client)['openapi.json']['get']>[0],
) {
  return {
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOpenapiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['openapi.json'].get({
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

export function getJobsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return ['jobs', '/jobs/{id}', toValue(params)] as const
}

export function getJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBackupsQueryKey() {
  return ['backups', '/backups'] as const
}

export function getBackupsQueryOptions(options?: Parameters<typeof client.backups.get>[0]) {
  return {
    queryKey: getBackupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBackups<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
          ReturnType<typeof getBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBackupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backups.get({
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

export function getPostBackupsMutationKey() {
  return ['backups', '/backups', 'POST'] as const
}

export function getPostBackupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backups.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.backups.post>[0]
      options?: Parameters<typeof client.backups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackups<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backups.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.backups.post>[0]
            options?: Parameters<typeof client.backups.post>[1]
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
  const mutationDefaults = getPostBackupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupsFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
) {
  return ['backups', '/backups/{filename}', toValue(params)] as const
}

export function getBackupsFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: Parameters<ReturnType<typeof client.backups>['get']>[0],
) {
  return {
    queryKey: computed(() => getBackupsFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .backups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBackupsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBackupsFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBackupsFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .backups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBackupsFilenameMutationKey() {
  return ['backups', '/backups/{filename}', 'DELETE'] as const
}

export function getDeleteBackupsFilenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.backups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.backups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupsFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupsFilename<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.backups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.backups>['delete']>[1]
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
  const mutationDefaults = getDeleteBackupsFilenameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackupsUploadMutationKey() {
  return ['backups', '/backups/upload', 'POST'] as const
}

export function getPostBackupsUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backups.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.backups.upload.post>[0]
      options?: Parameters<typeof client.backups.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupsUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backups.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.backups.upload.post>[0]
            options?: Parameters<typeof client.backups.upload.post>[1]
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
  const mutationDefaults = getPostBackupsUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupsSettingsQueryKey() {
  return ['backups', '/backups/settings'] as const
}

export function getBackupsSettingsQueryOptions(
  options?: Parameters<typeof client.backups.settings.get>[0],
) {
  return {
    queryKey: getBackupsSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backups.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBackupsSettings<
  TData = Extract<Awaited<ReturnType<typeof client.backups.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.backups.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.backups.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getBackupsSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backups.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBackupsSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backups.settings.get({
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

export function getPatchBackupsSettingsMutationKey() {
  return ['backups', '/backups/settings', 'PATCH'] as const
}

export function getPatchBackupsSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backups.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.backups.settings.patch>[0]
      options?: Parameters<typeof client.backups.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBackupsSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBackupsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.backups.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.backups.settings.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.backups.settings.patch>[0]
            options?: Parameters<typeof client.backups.settings.patch>[1]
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
  const mutationDefaults = getPatchBackupsSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnnouncementsQueryKey() {
  return ['announcements', '/announcements'] as const
}

export function getAnnouncementsQueryOptions(
  options?: Parameters<typeof client.announcements.get>[0],
) {
  return {
    queryKey: getAnnouncementsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.announcements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnnouncements<
  TData = Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
          ReturnType<typeof getAnnouncementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnnouncementsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.announcements.get({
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

export function getAnnouncementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.announcements>[0]>,
) {
  return ['announcements', '/announcements/{id}', toValue(params)] as const
}

export function getAnnouncementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.announcements>[0]>,
  options?: Parameters<ReturnType<typeof client.announcements>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnouncementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .announcements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnnouncementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.announcements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.announcements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.announcements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.announcements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.announcements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnouncementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.announcements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnnouncementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .announcements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
