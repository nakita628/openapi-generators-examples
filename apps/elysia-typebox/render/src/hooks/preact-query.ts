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

export function getBlueprintsKey() {
  return ['blueprints'] as const
}

export function getBuildSourcesKey() {
  return ['build-sources'] as const
}

export function getCronJobsKey() {
  return ['cron-jobs'] as const
}

export function getDedicatedIpsKey() {
  return ['dedicated-ips'] as const
}

export function getDisksKey() {
  return ['disks'] as const
}

export function getEnvGroupsKey() {
  return ['env-groups'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFlowRunsKey() {
  return ['flow-runs'] as const
}

export function getFlowsKey() {
  return ['flows'] as const
}

export function getKeyValueKey() {
  return ['key-value'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getMaintenanceKey() {
  return ['maintenance'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getMetricsStreamKey() {
  return ['metrics-stream'] as const
}

export function getNotificationSettingsKey() {
  return ['notification-settings'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getOwnersKey() {
  return ['owners'] as const
}

export function getPostgresKey() {
  return ['postgres'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getRedisKey() {
  return ['redis'] as const
}

export function getRegistrycredentialsKey() {
  return ['registrycredentials'] as const
}

export function getSandboxGroupsKey() {
  return ['sandbox-groups'] as const
}

export function getSandboxesKey() {
  return ['sandboxes'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getTaskRunsKey() {
  return ['task-runs'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getWorkflowversionsKey() {
  return ['workflowversions'] as const
}

export function getBlueprintsQueryKey(options?: Parameters<typeof client.blueprints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blueprints', '/blueprints', keyArgs] as const
}

export function getBlueprintsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.get>>['error'], null>,
>(options?: Parameters<typeof client.blueprints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlueprintsQueryKey>
  >({
    queryKey: getBlueprintsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blueprints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBlueprints<
  TData = Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlueprintsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blueprints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlueprintsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlueprints<
  TData = Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlueprintsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blueprints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlueprintsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBlueprintsValidateMutationKey() {
  return ['blueprints', '/blueprints/validate', 'POST'] as const
}

export function getPostBlueprintsValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.blueprints.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.blueprints.validate.post>[0]
      options?: Parameters<typeof client.blueprints.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlueprintsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blueprints.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBlueprintsValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.blueprints.validate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.blueprints.validate.post>[0]
          options?: Parameters<typeof client.blueprints.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBlueprintsValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOwnersOwnerIdMembersUserIdMutationKey() {
  return ['owners', '/owners/{ownerId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteOwnersOwnerIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.owners>[0],
  params2: Parameters<ReturnType<typeof client.owners>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOwnersOwnerIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.owners(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOwnersOwnerIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.owners>[0],
  params2: Parameters<ReturnType<typeof client.owners>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOwnersOwnerIdMembersUserIdMutationOptions<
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

export function getPatchOwnersOwnerIdMembersUserIdMutationKey() {
  return ['owners', '/owners/{ownerId}/members/{userId}', 'PATCH'] as const
}

export function getPatchOwnersOwnerIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.owners>[0],
  params2: Parameters<ReturnType<typeof client.owners>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOwnersOwnerIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.owners(params).members(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOwnersOwnerIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.owners>[0],
  params2: Parameters<ReturnType<typeof client.owners>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOwnersOwnerIdMembersUserIdMutationOptions<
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

export function getBlueprintsBlueprintIdQueryKey(params: Parameters<typeof client.blueprints>[0]) {
  return ['blueprints', '/blueprints/{blueprintId}', params] as const
}

export function getBlueprintsBlueprintIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: Parameters<ReturnType<typeof client.blueprints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlueprintsBlueprintIdQueryKey>
  >({
    queryKey: getBlueprintsBlueprintIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blueprints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlueprintsBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlueprintsBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blueprints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlueprintsBlueprintIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlueprintsBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlueprintsBlueprintIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blueprints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlueprintsBlueprintIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBlueprintsBlueprintIdMutationKey() {
  return ['blueprints', '/blueprints/{blueprintId}', 'DELETE'] as const
}

export function getDeleteBlueprintsBlueprintIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.blueprints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blueprints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.blueprints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.blueprints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlueprintsBlueprintIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blueprints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBlueprintsBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blueprints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.blueprints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.blueprints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBlueprintsBlueprintIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchBlueprintsBlueprintIdMutationKey() {
  return ['blueprints', '/blueprints/{blueprintId}', 'PATCH'] as const
}

export function getPatchBlueprintsBlueprintIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.blueprints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blueprints>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.blueprints>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.blueprints>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBlueprintsBlueprintIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blueprints(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBlueprintsBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blueprints>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.blueprints>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.blueprints>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBlueprintsBlueprintIdMutationOptions<TError, TOnMutateResult>(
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

export function getBlueprintsBlueprintIdSyncsQueryKey(
  params: Parameters<typeof client.blueprints>[0],
  options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blueprints', '/blueprints/{blueprintId}/syncs', params, keyArgs] as const
}

export function getBlueprintsBlueprintIdSyncsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlueprintsBlueprintIdSyncsQueryKey>
  >({
    queryKey: getBlueprintsBlueprintIdSyncsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blueprints(params)
        .syncs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBlueprintsBlueprintIdSyncs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlueprintsBlueprintIdSyncsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBlueprintsBlueprintIdSyncsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlueprintsBlueprintIdSyncs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blueprints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlueprintsBlueprintIdSyncsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlueprintsBlueprintIdSyncsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDedicatedIpsQueryKey(
  options: Parameters<(typeof client)['dedicated-ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dedicated-ips', '/dedicated-ips', keyArgs] as const
}

export function getDedicatedIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['dedicated-ips']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDedicatedIpsQueryKey>
  >({
    queryKey: getDedicatedIpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dedicated-ips'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDedicatedIps<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDedicatedIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dedicated-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDedicatedIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDedicatedIps<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDedicatedIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dedicated-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDedicatedIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDedicatedIpsMutationKey() {
  return ['dedicated-ips', '/dedicated-ips', 'POST'] as const
}

export function getPostDedicatedIpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['dedicated-ips']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['dedicated-ips']['post']>[0]
      options?: Parameters<(typeof client)['dedicated-ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDedicatedIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dedicated-ips'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDedicatedIps<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dedicated-ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['dedicated-ips']['post']>[0]
          options?: Parameters<(typeof client)['dedicated-ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDedicatedIpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDedicatedIpsDedicatedIpIdQueryKey(
  params: Parameters<(typeof client)['dedicated-ips']>[0],
) {
  return ['dedicated-ips', '/dedicated-ips/{dedicatedIpId}', params] as const
}

export function getDedicatedIpsDedicatedIpIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dedicated-ips']>[0],
  options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDedicatedIpsDedicatedIpIdQueryKey>
  >({
    queryKey: getDedicatedIpsDedicatedIpIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dedicated-ips'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDedicatedIpsDedicatedIpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dedicated-ips']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDedicatedIpsDedicatedIpIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDedicatedIpsDedicatedIpIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDedicatedIpsDedicatedIpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dedicated-ips']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDedicatedIpsDedicatedIpIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDedicatedIpsDedicatedIpIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDedicatedIpsDedicatedIpIdMutationKey() {
  return ['dedicated-ips', '/dedicated-ips/{dedicatedIpId}', 'DELETE'] as const
}

export function getDeleteDedicatedIpsDedicatedIpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dedicated-ips']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDedicatedIpsDedicatedIpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dedicated-ips'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDedicatedIpsDedicatedIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dedicated-ips']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDedicatedIpsDedicatedIpIdMutationOptions<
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

export function getPatchDedicatedIpsDedicatedIpIdMutationKey() {
  return ['dedicated-ips', '/dedicated-ips/{dedicatedIpId}', 'PATCH'] as const
}

export function getPatchDedicatedIpsDedicatedIpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dedicated-ips']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dedicated-ips']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDedicatedIpsDedicatedIpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dedicated-ips'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDedicatedIpsDedicatedIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dedicated-ips']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['dedicated-ips']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDedicatedIpsDedicatedIpIdMutationOptions<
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

export function getDisksQueryKey(options?: Parameters<typeof client.disks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['disks', '/disks', keyArgs] as const
}

export function getDisksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disks.get>>['error'], null>,
>(options?: Parameters<typeof client.disks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDisksQueryKey>
  >({
    queryKey: getDisksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.disks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDisks<
  TData = Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDisksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.disks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDisksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDisks<
  TData = Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDisksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.disks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDisksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDisksMutationKey() {
  return ['disks', '/disks', 'POST'] as const
}

export function getPostDisksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.disks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.disks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.disks.post>[0]
      options?: Parameters<typeof client.disks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisks<
  TError = Exclude<Awaited<ReturnType<typeof client.disks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.disks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.disks.post>[0]
          options?: Parameters<typeof client.disks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDisksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDisksDiskIdQueryKey(params: Parameters<typeof client.disks>[0]) {
  return ['disks', '/disks/{diskId}', params] as const
}

export function getDisksDiskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.disks>[0],
  options?: Parameters<ReturnType<typeof client.disks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDisksDiskIdQueryKey>
  >({
    queryKey: getDisksDiskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .disks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDisksDiskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDisksDiskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDisksDiskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDisksDiskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDisksDiskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDisksDiskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDisksDiskIdMutationKey() {
  return ['disks', '/disks/{diskId}', 'DELETE'] as const
}

export function getDeleteDisksDiskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.disks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.disks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.disks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDisksDiskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDisksDiskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.disks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.disks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDisksDiskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDisksDiskIdMutationKey() {
  return ['disks', '/disks/{diskId}', 'PATCH'] as const
}

export function getPatchDisksDiskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.disks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.disks>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.disks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.disks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDisksDiskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDisksDiskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.disks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.disks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDisksDiskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDisksDiskIdSnapshotsQueryKey(params: Parameters<typeof client.disks>[0]) {
  return ['disks', '/disks/{diskId}/snapshots', params] as const
}

export function getDisksDiskIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.disks>[0],
  options?: Parameters<ReturnType<typeof client.disks>['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDisksDiskIdSnapshotsQueryKey>
  >({
    queryKey: getDisksDiskIdSnapshotsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .disks(params)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDisksDiskIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDisksDiskIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDisksDiskIdSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDisksDiskIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDisksDiskIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDisksDiskIdSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDisksDiskIdSnapshotsRestoreMutationKey() {
  return ['disks', '/disks/{diskId}/snapshots/restore', 'POST'] as const
}

export function getPostDisksDiskIdSnapshotsRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.disks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.disks>['snapshots']['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.disks>['snapshots']['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisksDiskIdSnapshotsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disks(params).snapshots.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisksDiskIdSnapshotsRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.disks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['restore']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.disks>['snapshots']['restore']['post']>[0]
          options?: Parameters<ReturnType<typeof client.disks>['snapshots']['restore']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDisksDiskIdSnapshotsRestoreMutationOptions<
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

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOwnersQueryKey(options?: Parameters<typeof client.owners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['owners', '/owners', keyArgs] as const
}

export function getOwnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.owners.get>>['error'], null>,
>(options?: Parameters<typeof client.owners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOwnersQueryKey>
  >({
    queryKey: getOwnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.owners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOwners<
  TData = Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.owners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.owners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOwnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOwners<
  TData = Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.owners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.owners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOwnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOwnersOwnerIdQueryKey(params: Parameters<typeof client.owners>[0]) {
  return ['owners', '/owners/{ownerId}', params] as const
}

export function getOwnersOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.owners>[0],
  options?: Parameters<ReturnType<typeof client.owners>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOwnersOwnerIdQueryKey>
  >({
    queryKey: getOwnersOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOwnersOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.owners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOwnersOwnerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOwnersOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.owners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOwnersOwnerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOwnersOwnerIdMembersQueryKey(params: Parameters<typeof client.owners>[0]) {
  return ['owners', '/owners/{ownerId}/members', params] as const
}

export function getOwnersOwnerIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owners>[0],
  options?: Parameters<ReturnType<typeof client.owners>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnersOwnerIdMembersQueryKey>
  >({
    queryKey: getOwnersOwnerIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owners(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOwnersOwnerIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersOwnerIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOwnersOwnerIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnersOwnerIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersOwnerIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOwnersOwnerIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOwnersOwnerIdAuditLogsQueryKey(
  params: Parameters<typeof client.owners>[0],
  options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['owners', '/owners/{ownerId}/audit-logs', params, keyArgs] as const
}

export function getOwnersOwnerIdAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owners>[0],
  options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnersOwnerIdAuditLogsQueryKey>
  >({
    queryKey: getOwnersOwnerIdAuditLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owners(params)
        ['audit-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOwnersOwnerIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersOwnerIdAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOwnersOwnerIdAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnersOwnerIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnersOwnerIdAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOwnersOwnerIdAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrgIdAuditLogsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{orgId}/audit-logs', params, keyArgs] as const
}

export function getOrganizationsOrgIdAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrgIdAuditLogsQueryKey>
  >({
    queryKey: getOrganizationsOrgIdAuditLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['audit-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrgIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrgIdAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrgIdAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrgIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrgIdAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrgIdAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationSettingsOwnersOwnerIdQueryKey(
  params: Parameters<(typeof client)['notification-settings']['owners']>[0],
) {
  return ['notification-settings', '/notification-settings/owners/{ownerId}', params] as const
}

export function getNotificationSettingsOwnersOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']['owners']>[0],
  options?: Parameters<ReturnType<(typeof client)['notification-settings']['owners']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsOwnersOwnerIdQueryKey>
  >({
    queryKey: getNotificationSettingsOwnersOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['notification-settings']
        .owners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationSettingsOwnersOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']['owners']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationSettingsOwnersOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['notification-settings']['owners']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationSettingsOwnersOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationSettingsOwnersOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']['owners']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationSettingsOwnersOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['notification-settings']['owners']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationSettingsOwnersOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchNotificationSettingsOwnersOwnerIdMutationKey() {
  return ['notification-settings', '/notification-settings/owners/{ownerId}', 'PATCH'] as const
}

export function getPatchNotificationSettingsOwnersOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['notification-settings']['owners']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['notification-settings']['owners']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['notification-settings']['owners']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationSettingsOwnersOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notification-settings']
        .owners(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationSettingsOwnersOwnerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['notification-settings']['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['notification-settings']['owners']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['notification-settings']['owners']>['patch']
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
  const mutationDefaults = getPatchNotificationSettingsOwnersOwnerIdMutationOptions<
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

export function getNotificationSettingsOverridesQueryKey(
  options?: Parameters<(typeof client)['notification-settings']['overrides']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification-settings', '/notification-settings/overrides', keyArgs] as const
}

export function getNotificationSettingsOverridesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['notification-settings']['overrides']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsOverridesQueryKey>
  >({
    queryKey: getNotificationSettingsOverridesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['notification-settings'].overrides.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationSettingsOverrides<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationSettingsOverridesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['notification-settings']['overrides']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationSettingsOverridesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationSettingsOverrides<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationSettingsOverridesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['notification-settings']['overrides']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationSettingsOverridesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationSettingsOverridesServicesServiceIdQueryKey(
  params: Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
) {
  return [
    'notification-settings',
    '/notification-settings/overrides/services/{serviceId}',
    params,
  ] as const
}

export function getNotificationSettingsOverridesServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsOverridesServicesServiceIdQueryKey>
  >({
    queryKey: getNotificationSettingsOverridesServicesServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['notification-settings'].overrides
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationSettingsOverridesServicesServiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationSettingsOverridesServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationSettingsOverridesServicesServiceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationSettingsOverridesServicesServiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationSettingsOverridesServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationSettingsOverridesServicesServiceIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchNotificationSettingsOverridesServicesServiceIdMutationKey() {
  return [
    'notification-settings',
    '/notification-settings/overrides/services/{serviceId}',
    'PATCH',
  ] as const
}

export function getPatchNotificationSettingsOverridesServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['notification-settings']['overrides']['services']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationSettingsOverridesServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notification-settings'].overrides
        .services(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationSettingsOverridesServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['notification-settings']['overrides']['services']>['patch']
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
  const mutationDefaults = getPatchNotificationSettingsOverridesServicesServiceIdMutationOptions<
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

export function getRegistrycredentialsQueryKey(
  options?: Parameters<typeof client.registrycredentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registrycredentials', '/registrycredentials', keyArgs] as const
}

export function getRegistrycredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.registrycredentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.get>>['error'], null>,
>(options?: Parameters<typeof client.registrycredentials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registrycredentials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrycredentialsQueryKey>
  >({
    queryKey: getRegistrycredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registrycredentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrycredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.registrycredentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.registrycredentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrycredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrycredentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegistrycredentialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegistrycredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.registrycredentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.registrycredentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrycredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrycredentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegistrycredentialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRegistrycredentialsMutationKey() {
  return ['registrycredentials', '/registrycredentials', 'POST'] as const
}

export function getPostRegistrycredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registrycredentials.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registrycredentials.post>[0]
      options?: Parameters<typeof client.registrycredentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistrycredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrycredentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistrycredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.registrycredentials.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.registrycredentials.post>[0]
          options?: Parameters<typeof client.registrycredentials.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegistrycredentialsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistrycredentialsRegistryCredentialIdQueryKey(
  params: Parameters<typeof client.registrycredentials>[0],
) {
  return ['registrycredentials', '/registrycredentials/{registryCredentialId}', params] as const
}

export function getRegistrycredentialsRegistryCredentialIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrycredentials>[0],
  options?: Parameters<ReturnType<typeof client.registrycredentials>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrycredentialsRegistryCredentialIdQueryKey>
  >({
    queryKey: getRegistrycredentialsRegistryCredentialIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registrycredentials(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrycredentialsRegistryCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrycredentials>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrycredentialsRegistryCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrycredentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRegistrycredentialsRegistryCredentialIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRegistrycredentialsRegistryCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registrycredentials>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrycredentialsRegistryCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrycredentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRegistrycredentialsRegistryCredentialIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteRegistrycredentialsRegistryCredentialIdMutationKey() {
  return ['registrycredentials', '/registrycredentials/{registryCredentialId}', 'DELETE'] as const
}

export function getDeleteRegistrycredentialsRegistryCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registrycredentials>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registrycredentials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.registrycredentials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegistrycredentialsRegistryCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrycredentials(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegistrycredentialsRegistryCredentialId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrycredentials>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.registrycredentials>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.registrycredentials>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRegistrycredentialsRegistryCredentialIdMutationOptions<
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

export function getPatchRegistrycredentialsRegistryCredentialIdMutationKey() {
  return ['registrycredentials', '/registrycredentials/{registryCredentialId}', 'PATCH'] as const
}

export function getPatchRegistrycredentialsRegistryCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registrycredentials>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registrycredentials>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.registrycredentials>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRegistrycredentialsRegistryCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrycredentials(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRegistrycredentialsRegistryCredentialId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.registrycredentials>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.registrycredentials>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.registrycredentials>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRegistrycredentialsRegistryCredentialIdMutationOptions<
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

export function getServicesQueryKey(options?: Parameters<typeof client.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services', keyArgs] as const
}

export function getServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesQueryKey>
  >({
    queryKey: getServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostServicesMutationKey() {
  return ['services', '/services', 'POST'] as const
}

export function getPostServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.services.post>[0]
      options?: Parameters<typeof client.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServices<
  TError = Exclude<Awaited<ReturnType<typeof client.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.services.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.services.post>[0]
          options?: Parameters<typeof client.services.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServicesServiceIdQueryKey(params: Parameters<typeof client.services>[0]) {
  return ['services', '/services/{serviceId}', params] as const
}

export function getServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdQueryKey>
  >({
    queryKey: getServicesServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServicesServiceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServicesServiceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteServicesServiceIdMutationKey() {
  return ['services', '/services/{serviceId}', 'DELETE'] as const
}

export function getDeleteServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.services>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.services>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServicesServiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchServicesServiceIdMutationKey() {
  return ['services', '/services/{serviceId}', 'PATCH'] as const
}

export function getPatchServicesServiceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.services>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServicesServiceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.services>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchServicesServiceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServicesServiceIdCachePurgeMutationKey() {
  return ['services', '/services/{serviceId}/cache/purge', 'POST'] as const
}

export function getPostServicesServiceIdCachePurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['cache']['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['cache']['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['cache']['purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['cache']['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdCachePurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).cache.purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdCachePurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['cache']['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['cache']['purge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['cache']['purge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['cache']['purge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdCachePurgeMutationOptions<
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

export function getServicesServiceIdDeploysQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/deploys', params, keyArgs] as const
}

export function getServicesServiceIdDeploysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdDeploysQueryKey>
  >({
    queryKey: getServicesServiceIdDeploysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .deploys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdDeploys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdDeploysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdDeploysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdDeploys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdDeploysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdDeploysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServicesServiceIdDeploysMutationKey() {
  return ['services', '/services/{serviceId}/deploys', 'POST'] as const
}

export function getPostServicesServiceIdDeploysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['deploys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['deploys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdDeploysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).deploys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdDeploys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['deploys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['deploys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdDeploysMutationOptions<TError, TOnMutateResult>(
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

export function getServicesServiceIdDeploysDeployIdQueryKey(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['deploys']>[0],
) {
  return ['services', '/services/{serviceId}/deploys/{deployId}', params, params2] as const
}

export function getServicesServiceIdDeploysDeployIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['deploys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdDeploysDeployIdQueryKey>
  >({
    queryKey: getServicesServiceIdDeploysDeployIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .deploys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['deploys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdDeploysDeployIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdDeploysDeployIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['deploys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdDeploysDeployIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdDeploysDeployIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServicesServiceIdDeploysDeployIdCancelMutationKey() {
  return ['services', '/services/{serviceId}/deploys/{deployId}/cancel', 'POST'] as const
}

export function getPostServicesServiceIdDeploysDeployIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['deploys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdDeploysDeployIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .services(params)
        .deploys(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdDeploysDeployIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['deploys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']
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
  const mutationDefaults = getPostServicesServiceIdDeploysDeployIdCancelMutationOptions<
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

export function getPostServicesServiceIdRollbackMutationKey() {
  return ['services', '/services/{serviceId}/rollback', 'POST'] as const
}

export function getPostServicesServiceIdRollbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['rollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['rollback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['rollback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['rollback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdRollback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['rollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['rollback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['rollback']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['rollback']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdRollbackMutationOptions<TError, TOnMutateResult>(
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

export function getServicesServiceIdEnvVarsQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/env-vars', params, keyArgs] as const
}

export function getServicesServiceIdEnvVarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdEnvVarsQueryKey>
  >({
    queryKey: getServicesServiceIdEnvVarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['env-vars'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdEnvVars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdEnvVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdEnvVarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdEnvVars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdEnvVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdEnvVarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServicesServiceIdEnvVarsMutationKey() {
  return ['services', '/services/{serviceId}/env-vars', 'PUT'] as const
}

export function getPutServicesServiceIdEnvVarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['env-vars']['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['env-vars']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdEnvVarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params)['env-vars'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdEnvVars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['env-vars']['put']>[0]
          options?: Parameters<ReturnType<typeof client.services>['env-vars']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServicesServiceIdEnvVarsMutationOptions<TError, TOnMutateResult>(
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

export function getServicesServiceIdEnvVarsEnvVarKeyQueryKey(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
) {
  return ['services', '/services/{serviceId}/env-vars/{envVarKey}', params, params2] as const
}

export function getServicesServiceIdEnvVarsEnvVarKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdEnvVarsEnvVarKeyQueryKey>
  >({
    queryKey: getServicesServiceIdEnvVarsEnvVarKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['env-vars'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdEnvVarsEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdEnvVarsEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServicesServiceIdEnvVarsEnvVarKeyMutationKey() {
  return ['services', '/services/{serviceId}/env-vars/{envVarKey}', 'PUT'] as const
}

export function getPutServicesServiceIdEnvVarsEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdEnvVarsEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params)['env-vars'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServicesServiceIdEnvVarsEnvVarKeyMutationOptions<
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

export function getDeleteServicesServiceIdEnvVarsEnvVarKeyMutationKey() {
  return ['services', '/services/{serviceId}/env-vars/{envVarKey}', 'DELETE'] as const
}

export function getDeleteServicesServiceIdEnvVarsEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdEnvVarsEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .services(params)
        ['env-vars'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']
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
  const mutationDefaults = getDeleteServicesServiceIdEnvVarsEnvVarKeyMutationOptions<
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

export function getServicesServiceIdSecretFilesQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/secret-files', params, keyArgs] as const
}

export function getServicesServiceIdSecretFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdSecretFilesQueryKey>
  >({
    queryKey: getServicesServiceIdSecretFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['secret-files'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdSecretFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdSecretFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdSecretFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdSecretFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdSecretFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdSecretFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServicesServiceIdSecretFilesMutationKey() {
  return ['services', '/services/{serviceId}/secret-files', 'PUT'] as const
}

export function getPutServicesServiceIdSecretFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['secret-files']['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['secret-files']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdSecretFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params)['secret-files'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdSecretFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['secret-files']['put']>[0]
          options?: Parameters<ReturnType<typeof client.services>['secret-files']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServicesServiceIdSecretFilesMutationOptions<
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

export function getServicesServiceIdSecretFilesEnvVarKeyQueryKey(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
) {
  return ['services', '/services/{serviceId}/secret-files/{envVarKey}', params, params2] as const
}

export function getServicesServiceIdSecretFilesEnvVarKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdSecretFilesEnvVarKeyQueryKey>
  >({
    queryKey: getServicesServiceIdSecretFilesEnvVarKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['secret-files'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdSecretFilesEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdSecretFilesEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdSecretFilesEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdSecretFilesEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServicesServiceIdSecretFilesEnvVarKeyMutationKey() {
  return ['services', '/services/{serviceId}/secret-files/{envVarKey}', 'PUT'] as const
}

export function getPutServicesServiceIdSecretFilesEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdSecretFilesEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .services(params)
        ['secret-files'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['secret-files']>['put']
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
  const mutationDefaults = getPutServicesServiceIdSecretFilesEnvVarKeyMutationOptions<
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

export function getDeleteServicesServiceIdSecretFilesEnvVarKeyMutationKey() {
  return ['services', '/services/{serviceId}/secret-files/{envVarKey}', 'DELETE'] as const
}

export function getDeleteServicesServiceIdSecretFilesEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdSecretFilesEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .services(params)
        ['secret-files'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']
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
  const mutationDefaults = getDeleteServicesServiceIdSecretFilesEnvVarKeyMutationOptions<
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

export function getServicesServiceIdEventsQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/events', params, keyArgs] as const
}

export function getServicesServiceIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdEventsQueryKey>
  >({
    queryKey: getServicesServiceIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServicesServiceIdHeadersQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/headers', params, keyArgs] as const
}

export function getServicesServiceIdHeadersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdHeadersQueryKey>
  >({
    queryKey: getServicesServiceIdHeadersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .headers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdHeaders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdHeadersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdHeaders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdHeadersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServicesServiceIdHeadersMutationKey() {
  return ['services', '/services/{serviceId}/headers', 'PUT'] as const
}

export function getPutServicesServiceIdHeadersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['headers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['headers']['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['headers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).headers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdHeaders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['headers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['headers']['put']>[0]
          options?: Parameters<ReturnType<typeof client.services>['headers']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServicesServiceIdHeadersMutationOptions<TError, TOnMutateResult>(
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

export function getPostServicesServiceIdHeadersMutationKey() {
  return ['services', '/services/{serviceId}/headers', 'POST'] as const
}

export function getPostServicesServiceIdHeadersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['headers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['headers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['headers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).headers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdHeaders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['headers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['headers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['headers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdHeadersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteServicesServiceIdHeadersHeaderIdMutationKey() {
  return ['services', '/services/{serviceId}/headers/{headerId}', 'DELETE'] as const
}

export function getDeleteServicesServiceIdHeadersHeaderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['headers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdHeadersHeaderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).headers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceIdHeadersHeaderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['headers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['headers']>['delete']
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
  const mutationDefaults = getDeleteServicesServiceIdHeadersHeaderIdMutationOptions<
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

export function getServicesServiceIdRoutesQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/routes', params, keyArgs] as const
}

export function getServicesServiceIdRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdRoutesQueryKey>
  >({
    queryKey: getServicesServiceIdRoutesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServicesServiceIdRoutesMutationKey() {
  return ['services', '/services/{serviceId}/routes', 'PUT'] as const
}

export function getPutServicesServiceIdRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['routes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['routes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['routes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).routes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['routes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['routes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.services>['routes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServicesServiceIdRoutesMutationOptions<TError, TOnMutateResult>(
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

export function getPostServicesServiceIdRoutesMutationKey() {
  return ['services', '/services/{serviceId}/routes', 'POST'] as const
}

export function getPostServicesServiceIdRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['routes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['routes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['routes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['routes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['routes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdRoutesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteServicesServiceIdRoutesRouteIdMutationKey() {
  return ['services', '/services/{serviceId}/routes/{routeId}', 'DELETE'] as const
}

export function getDeleteServicesServiceIdRoutesRouteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['routes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdRoutesRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).routes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceIdRoutesRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['routes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['routes']>['delete']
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
  const mutationDefaults = getDeleteServicesServiceIdRoutesRouteIdMutationOptions<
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

export function getPatchServicesServiceIdRoutesRouteIdMutationKey() {
  return ['services', '/services/{serviceId}/routes/{routeId}', 'PATCH'] as const
}

export function getPatchServicesServiceIdRoutesRouteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['routes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchServicesServiceIdRoutesRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).routes(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServicesServiceIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['routes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchServicesServiceIdRoutesRouteIdMutationOptions<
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

export function getServicesServiceIdCustomDomainsQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/custom-domains', params, keyArgs] as const
}

export function getServicesServiceIdCustomDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdCustomDomainsQueryKey>
  >({
    queryKey: getServicesServiceIdCustomDomainsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['custom-domains'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdCustomDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdCustomDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdCustomDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdCustomDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdCustomDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdCustomDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServicesServiceIdCustomDomainsMutationKey() {
  return ['services', '/services/{serviceId}/custom-domains', 'POST'] as const
}

export function getPostServicesServiceIdCustomDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['custom-domains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['custom-domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdCustomDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params)['custom-domains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdCustomDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['custom-domains']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['custom-domains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdCustomDomainsMutationOptions<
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

export function getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
) {
  return [
    'services',
    '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
    params,
    params2,
  ] as const
}

export function getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey>
  >({
    queryKey: getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['custom-domains'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdCustomDomainsCustomDomainNameOrID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdCustomDomainsCustomDomainNameOrID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteServicesServiceIdCustomDomainsCustomDomainNameOrIDMutationKey() {
  return [
    'services',
    '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
    'DELETE',
  ] as const
}

export function getDeleteServicesServiceIdCustomDomainsCustomDomainNameOrIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdCustomDomainsCustomDomainNameOrIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .services(params)
        ['custom-domains'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceIdCustomDomainsCustomDomainNameOrID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']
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
    getDeleteServicesServiceIdCustomDomainsCustomDomainNameOrIDMutationOptions<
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

export function getPostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyMutationKey() {
  return [
    'services',
    '/services/{serviceId}/custom-domains/{customDomainNameOrID}/verify',
    'POST',
  ] as const
}

export function getPostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .services(params)
        ['custom-domains'](params2)
        .verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']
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
    getPostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyMutationOptions<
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

export function getPostServicesServiceIdSuspendMutationKey() {
  return ['services', '/services/{serviceId}/suspend', 'POST'] as const
}

export function getPostServicesServiceIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.services>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.services>['suspend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdSuspendMutationOptions<TError, TOnMutateResult>(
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

export function getPostServicesServiceIdResumeMutationKey() {
  return ['services', '/services/{serviceId}/resume', 'POST'] as const
}

export function getPostServicesServiceIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.services>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.services>['resume']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdResumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostServicesServiceIdRestartMutationKey() {
  return ['services', '/services/{serviceId}/restart', 'POST'] as const
}

export function getPostServicesServiceIdRestartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['restart']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.services>['restart']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['restart']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdRestart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['restart']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.services>['restart']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['restart']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdRestartMutationOptions<TError, TOnMutateResult>(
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

export function getPostServicesServiceIdScaleMutationKey() {
  return ['services', '/services/{serviceId}/scale', 'POST'] as const
}

export function getPostServicesServiceIdScaleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['scale']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['scale']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['scale']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).scale.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdScale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['scale']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['scale']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['scale']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdScaleMutationOptions<TError, TOnMutateResult>(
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

export function getPutServicesServiceIdAutoscalingMutationKey() {
  return ['services', '/services/{serviceId}/autoscaling', 'PUT'] as const
}

export function getPutServicesServiceIdAutoscalingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['autoscaling']['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['autoscaling']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesServiceIdAutoscalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).autoscaling.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServicesServiceIdAutoscaling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['autoscaling']['put']>[0]
          options?: Parameters<ReturnType<typeof client.services>['autoscaling']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServicesServiceIdAutoscalingMutationOptions<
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

export function getDeleteServicesServiceIdAutoscalingMutationKey() {
  return ['services', '/services/{serviceId}/autoscaling', 'DELETE'] as const
}

export function getDeleteServicesServiceIdAutoscalingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.services>['autoscaling']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.services>['autoscaling']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServicesServiceIdAutoscalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).autoscaling.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServicesServiceIdAutoscaling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.services>['autoscaling']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.services>['autoscaling']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServicesServiceIdAutoscalingMutationOptions<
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

export function getPostServicesServiceIdPreviewMutationKey() {
  return ['services', '/services/{serviceId}/preview', 'POST'] as const
}

export function getPostServicesServiceIdPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['preview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['preview']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['preview']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdPreviewMutationOptions<TError, TOnMutateResult>(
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

export function getServicesServiceIdJobsQueryKey(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/jobs', params, keyArgs] as const
}

export function getServicesServiceIdJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdJobsQueryKey>
  >({
    queryKey: getServicesServiceIdJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServicesServiceIdJobsMutationKey() {
  return ['services', '/services/{serviceId}/jobs', 'POST'] as const
}

export function getPostServicesServiceIdJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['jobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.services>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['jobs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.services>['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesServiceIdJobsMutationOptions<TError, TOnMutateResult>(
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

export function getServicesServiceIdJobsJobIdQueryKey(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['jobs']>[0],
) {
  return ['services', '/services/{serviceId}/jobs/{jobId}', params, params2] as const
}

export function getServicesServiceIdJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdJobsJobIdQueryKey>
  >({
    queryKey: getServicesServiceIdJobsJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdJobsJobIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdJobsJobIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServicesServiceIdJobsJobIdCancelMutationKey() {
  return ['services', '/services/{serviceId}/jobs/{jobId}/cancel', 'POST'] as const
}

export function getPostServicesServiceIdJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesServiceIdJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).jobs(params2).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesServiceIdJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.services>[0],
  params2: Parameters<ReturnType<typeof client.services>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']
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
  const mutationDefaults = getPostServicesServiceIdJobsJobIdCancelMutationOptions<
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

export function getServicesServiceIdInstancesQueryKey(
  params: Parameters<typeof client.services>[0],
) {
  return ['services', '/services/{serviceId}/instances', params] as const
}

export function getServicesServiceIdInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdInstancesQueryKey>
  >({
    queryKey: getServicesServiceIdInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdInstancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdInstancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServicesServiceIdOutboundIpsQueryKey(
  params: Parameters<typeof client.services>[0],
) {
  return ['services', '/services/{serviceId}/outbound-ips', params] as const
}

export function getServicesServiceIdOutboundIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['outbound-ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesServiceIdOutboundIpsQueryKey>
  >({
    queryKey: getServicesServiceIdOutboundIpsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        ['outbound-ips'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServicesServiceIdOutboundIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdOutboundIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['outbound-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServicesServiceIdOutboundIpsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServicesServiceIdOutboundIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesServiceIdOutboundIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['outbound-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServicesServiceIdOutboundIpsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCronJobsCronJobIdRunsMutationKey() {
  return ['cron-jobs', '/cron-jobs/{cronJobId}/runs', 'POST'] as const
}

export function getPostCronJobsCronJobIdRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cron-jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCronJobsCronJobIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cron-jobs'](params).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCronJobsCronJobIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['cron-jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCronJobsCronJobIdRunsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCronJobsCronJobIdRunsMutationKey() {
  return ['cron-jobs', '/cron-jobs/{cronJobId}/runs', 'DELETE'] as const
}

export function getDeleteCronJobsCronJobIdRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cron-jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCronJobsCronJobIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cron-jobs'](params).runs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCronJobsCronJobIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['cron-jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCronJobsCronJobIdRunsMutationOptions<TError, TOnMutateResult>(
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

export function getEventsEventIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{eventId}', params] as const
}

export function getEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdQueryKey>
  >({
    queryKey: getEventsEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsQueryKey(options: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options: Parameters<typeof client.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsQueryKey>
  >({
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsSubscribeQueryKey(options: Parameters<typeof client.logs.subscribe.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/subscribe', keyArgs] as const
}

export function getLogsSubscribeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.subscribe.get>>['error'], null>,
>(options: Parameters<typeof client.logs.subscribe.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsSubscribeQueryKey>
  >({
    queryKey: getLogsSubscribeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.subscribe.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsSubscribe<
  TData = Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.subscribe.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsSubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.subscribe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLogsSubscribeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsSubscribe<
  TData = Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.subscribe.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsSubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.subscribe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLogsSubscribeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsValuesQueryKey(options: Parameters<typeof client.logs.values.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/values', keyArgs] as const
}

export function getLogsValuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.values.get>>['error'], null>,
>(options: Parameters<typeof client.logs.values.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsValuesQueryKey>
  >({
    queryKey: getLogsValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.values.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.values.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLogsValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.values.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLogsValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsStreamsOwnerOwnerIdQueryKey(
  params: Parameters<typeof client.logs.streams.owner>[0],
) {
  return ['logs', '/logs/streams/owner/{ownerId}', params] as const
}

export function getLogsStreamsOwnerOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.streams.owner>[0],
  options?: Parameters<ReturnType<typeof client.logs.streams.owner>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsStreamsOwnerOwnerIdQueryKey>
  >({
    queryKey: getLogsStreamsOwnerOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.streams
        .owner(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogsStreamsOwnerOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.streams.owner>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsStreamsOwnerOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.streams.owner>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLogsStreamsOwnerOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLogsStreamsOwnerOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.streams.owner>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsStreamsOwnerOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.streams.owner>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLogsStreamsOwnerOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLogsStreamsOwnerOwnerIdMutationKey() {
  return ['logs', '/logs/streams/owner/{ownerId}', 'PUT'] as const
}

export function getPutLogsStreamsOwnerOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs.streams.owner>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.logs.streams.owner>['put']>[0]
      options?: Parameters<ReturnType<typeof client.logs.streams.owner>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLogsStreamsOwnerOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.streams.owner(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLogsStreamsOwnerOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.logs.streams.owner>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.logs.streams.owner>['put']>[0]
          options?: Parameters<ReturnType<typeof client.logs.streams.owner>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLogsStreamsOwnerOwnerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLogsStreamsOwnerOwnerIdMutationKey() {
  return ['logs', '/logs/streams/owner/{ownerId}', 'DELETE'] as const
}

export function getDeleteLogsStreamsOwnerOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs.streams.owner>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.logs.streams.owner>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.logs.streams.owner>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLogsStreamsOwnerOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.streams.owner(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLogsStreamsOwnerOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.logs.streams.owner>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.logs.streams.owner>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.logs.streams.owner>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLogsStreamsOwnerOwnerIdMutationOptions<TError, TOnMutateResult>(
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

export function getLogsStreamsResourceQueryKey(
  options?: Parameters<typeof client.logs.streams.resource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/streams/resource', keyArgs] as const
}

export function getLogsStreamsResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.streams.resource.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.streams.resource.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.streams.resource.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsStreamsResourceQueryKey>
  >({
    queryKey: getLogsStreamsResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.streams.resource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsStreamsResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.streams.resource.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsStreamsResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.streams.resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsStreamsResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsStreamsResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.streams.resource.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsStreamsResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.streams.resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsStreamsResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsStreamsResourceResourceIdQueryKey(
  params: Parameters<typeof client.logs.streams.resource>[0],
) {
  return ['logs', '/logs/streams/resource/{resourceId}', params] as const
}

export function getLogsStreamsResourceResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.streams.resource>[0],
  options?: Parameters<ReturnType<typeof client.logs.streams.resource>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLogsStreamsResourceResourceIdQueryKey>
  >({
    queryKey: getLogsStreamsResourceResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.streams
        .resource(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogsStreamsResourceResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.streams.resource>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsStreamsResourceResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.streams.resource>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLogsStreamsResourceResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLogsStreamsResourceResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.logs.streams.resource>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsStreamsResourceResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.streams.resource>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLogsStreamsResourceResourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLogsStreamsResourceResourceIdMutationKey() {
  return ['logs', '/logs/streams/resource/{resourceId}', 'PUT'] as const
}

export function getPutLogsStreamsResourceResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs.streams.resource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.logs.streams.resource>['put']>[0]
      options?: Parameters<ReturnType<typeof client.logs.streams.resource>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLogsStreamsResourceResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.streams.resource(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLogsStreamsResourceResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.logs.streams.resource>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.logs.streams.resource>['put']>[0]
          options?: Parameters<ReturnType<typeof client.logs.streams.resource>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLogsStreamsResourceResourceIdMutationOptions<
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

export function getDeleteLogsStreamsResourceResourceIdMutationKey() {
  return ['logs', '/logs/streams/resource/{resourceId}', 'DELETE'] as const
}

export function getDeleteLogsStreamsResourceResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs.streams.resource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.logs.streams.resource>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.logs.streams.resource>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLogsStreamsResourceResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.streams.resource(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLogsStreamsResourceResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.logs.streams.resource>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.logs.streams.resource>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.logs.streams.resource>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLogsStreamsResourceResourceIdMutationOptions<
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

export function getMetricsStreamOwnerIdQueryKey(
  params: Parameters<(typeof client)['metrics-stream']>[0],
) {
  return ['metrics-stream', '/metrics-stream/{ownerId}', params] as const
}

export function getMetricsStreamOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metrics-stream']>[0],
  options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsStreamOwnerIdQueryKey>
  >({
    queryKey: getMetricsStreamOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metrics-stream'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsStreamOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metrics-stream']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsStreamOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetricsStreamOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetricsStreamOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metrics-stream']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsStreamOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetricsStreamOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMetricsStreamOwnerIdMutationKey() {
  return ['metrics-stream', '/metrics-stream/{ownerId}', 'PUT'] as const
}

export function getPutMetricsStreamOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['metrics-stream']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['metrics-stream']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMetricsStreamOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metrics-stream'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMetricsStreamOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['metrics-stream']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['metrics-stream']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMetricsStreamOwnerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMetricsStreamOwnerIdMutationKey() {
  return ['metrics-stream', '/metrics-stream/{ownerId}', 'DELETE'] as const
}

export function getDeleteMetricsStreamOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['metrics-stream']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['metrics-stream']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetricsStreamOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metrics-stream'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetricsStreamOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['metrics-stream']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['metrics-stream']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMetricsStreamOwnerIdMutationOptions<TError, TOnMutateResult>(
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

export function getMetricsCpuQueryKey() {
  return ['metrics', '/metrics/cpu'] as const
}

export function getMetricsCpuQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cpu.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.cpu.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsCpuQueryKey>
  >({
    queryKey: getMetricsCpuQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.cpu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsCpu<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cpu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCpuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.cpu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsCpuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsCpu<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cpu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCpuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.cpu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsCpuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsCpuLimitQueryKey() {
  return ['metrics', '/metrics/cpu-limit'] as const
}

export function getMetricsCpuLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.metrics)['cpu-limit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsCpuLimitQueryKey>
  >({
    queryKey: getMetricsCpuLimitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['cpu-limit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsCpuLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCpuLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsCpuLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsCpuLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCpuLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsCpuLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsCpuTargetQueryKey() {
  return ['metrics', '/metrics/cpu-target'] as const
}

export function getMetricsCpuTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['cpu-target']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsCpuTargetQueryKey>
  >({
    queryKey: getMetricsCpuTargetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['cpu-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsCpuTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCpuTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsCpuTargetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsCpuTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsCpuTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsCpuTargetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsMemoryQueryKey() {
  return ['metrics', '/metrics/memory'] as const
}

export function getMetricsMemoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.memory.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.memory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMemoryQueryKey>
  >({
    queryKey: getMetricsMemoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.memory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsMemory<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.memory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMemoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.memory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsMemoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsMemory<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.memory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMemoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.memory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsMemoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsMemoryLimitQueryKey() {
  return ['metrics', '/metrics/memory-limit'] as const
}

export function getMetricsMemoryLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['memory-limit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMemoryLimitQueryKey>
  >({
    queryKey: getMetricsMemoryLimitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['memory-limit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsMemoryLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMemoryLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsMemoryLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsMemoryLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMemoryLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsMemoryLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsMemoryTargetQueryKey() {
  return ['metrics', '/metrics/memory-target'] as const
}

export function getMetricsMemoryTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['memory-target']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsMemoryTargetQueryKey>
  >({
    queryKey: getMetricsMemoryTargetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['memory-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsMemoryTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMemoryTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsMemoryTargetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsMemoryTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsMemoryTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsMemoryTargetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsHttpRequestsQueryKey() {
  return ['metrics', '/metrics/http-requests'] as const
}

export function getMetricsHttpRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['http-requests']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsHttpRequestsQueryKey>
  >({
    queryKey: getMetricsHttpRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['http-requests'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsHttpRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsHttpRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsHttpRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsHttpRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsHttpRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsHttpRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsHttpLatencyQueryKey() {
  return ['metrics', '/metrics/http-latency'] as const
}

export function getMetricsHttpLatencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['http-latency']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsHttpLatencyQueryKey>
  >({
    queryKey: getMetricsHttpLatencyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['http-latency'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsHttpLatency<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsHttpLatencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-latency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsHttpLatencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsHttpLatency<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsHttpLatencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-latency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsHttpLatencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsBandwidthQueryKey() {
  return ['metrics', '/metrics/bandwidth'] as const
}

export function getMetricsBandwidthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.bandwidth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsBandwidthQueryKey>
  >({
    queryKey: getMetricsBandwidthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.bandwidth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsBandwidth<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsBandwidthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.bandwidth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsBandwidthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsBandwidth<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsBandwidthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.bandwidth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsBandwidthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsBandwidthSourcesQueryKey() {
  return ['metrics', '/metrics/bandwidth-sources'] as const
}

export function getMetricsBandwidthSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['bandwidth-sources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsBandwidthSourcesQueryKey>
  >({
    queryKey: getMetricsBandwidthSourcesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['bandwidth-sources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsBandwidthSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsBandwidthSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['bandwidth-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsBandwidthSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsBandwidthSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsBandwidthSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['bandwidth-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsBandwidthSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsDiskUsageQueryKey() {
  return ['metrics', '/metrics/disk-usage'] as const
}

export function getMetricsDiskUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['disk-usage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsDiskUsageQueryKey>
  >({
    queryKey: getMetricsDiskUsageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['disk-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsDiskUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsDiskUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsDiskUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsDiskUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsDiskUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsDiskUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsDiskCapacityQueryKey() {
  return ['metrics', '/metrics/disk-capacity'] as const
}

export function getMetricsDiskCapacityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['disk-capacity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsDiskCapacityQueryKey>
  >({
    queryKey: getMetricsDiskCapacityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['disk-capacity'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsDiskCapacity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsDiskCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsDiskCapacityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsDiskCapacity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsDiskCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsDiskCapacityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsInstanceCountQueryKey() {
  return ['metrics', '/metrics/instance-count'] as const
}

export function getMetricsInstanceCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['instance-count']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsInstanceCountQueryKey>
  >({
    queryKey: getMetricsInstanceCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['instance-count'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsInstanceCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsInstanceCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['instance-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsInstanceCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsInstanceCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsInstanceCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['instance-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsInstanceCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsActiveConnectionsQueryKey() {
  return ['metrics', '/metrics/active-connections'] as const
}

export function getMetricsActiveConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['active-connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsActiveConnectionsQueryKey>
  >({
    queryKey: getMetricsActiveConnectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['active-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsActiveConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsActiveConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['active-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsActiveConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsActiveConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsActiveConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['active-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsActiveConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsReplicationLagQueryKey() {
  return ['metrics', '/metrics/replication-lag'] as const
}

export function getMetricsReplicationLagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['replication-lag']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsReplicationLagQueryKey>
  >({
    queryKey: getMetricsReplicationLagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['replication-lag'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsReplicationLag<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsReplicationLagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['replication-lag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsReplicationLagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsReplicationLag<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsReplicationLagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['replication-lag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsReplicationLagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsFiltersApplicationQueryKey() {
  return ['metrics', '/metrics/filters/application'] as const
}

export function getMetricsFiltersApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.metrics.filters.application.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsFiltersApplicationQueryKey>
  >({
    queryKey: getMetricsFiltersApplicationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.filters.application.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsFiltersApplication<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsFiltersApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsFiltersApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsFiltersApplication<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsFiltersApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsFiltersApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsFiltersHttpQueryKey() {
  return ['metrics', '/metrics/filters/http'] as const
}

export function getMetricsFiltersHttpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.http.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.filters.http.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.filters.http.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsFiltersHttpQueryKey>
  >({
    queryKey: getMetricsFiltersHttpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.filters.http.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsFiltersHttp<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.http.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsFiltersHttpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.http.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsFiltersHttpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsFiltersHttp<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.http.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsFiltersHttpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.http.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsFiltersHttpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsFiltersPathQueryKey() {
  return ['metrics', '/metrics/filters/path'] as const
}

export function getMetricsFiltersPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.path.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.filters.path.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.filters.path.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsFiltersPathQueryKey>
  >({
    queryKey: getMetricsFiltersPathQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.filters.path.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsFiltersPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.path.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsFiltersPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.path.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsFiltersPathQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsFiltersPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.path.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsFiltersPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.path.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsFiltersPathQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsTaskRunsQueuedQueryKey() {
  return ['metrics', '/metrics/task-runs-queued'] as const
}

export function getMetricsTaskRunsQueuedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['task-runs-queued']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsTaskRunsQueuedQueryKey>
  >({
    queryKey: getMetricsTaskRunsQueuedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['task-runs-queued'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsTaskRunsQueued<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsTaskRunsQueuedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-queued']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsTaskRunsQueuedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsTaskRunsQueued<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsTaskRunsQueuedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-queued']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsTaskRunsQueuedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsTaskRunsCompletedQueryKey() {
  return ['metrics', '/metrics/task-runs-completed'] as const
}

export function getMetricsTaskRunsCompletedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.metrics)['task-runs-completed']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsTaskRunsCompletedQueryKey>
  >({
    queryKey: getMetricsTaskRunsCompletedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics['task-runs-completed'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetricsTaskRunsCompleted<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsTaskRunsCompletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-completed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsTaskRunsCompletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetricsTaskRunsCompleted<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsTaskRunsCompletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-completed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsTaskRunsCompletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeyValueQueryKey(options?: Parameters<(typeof client)['key-value']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['key-value', '/key-value', keyArgs] as const
}

export function getKeyValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['key-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['key-value']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['key-value']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeyValueQueryKey>
  >({
    queryKey: getKeyValueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['key-value'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeyValue<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['key-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['key-value']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeyValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['key-value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeyValueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeyValue<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['key-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['key-value']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeyValueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['key-value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeyValueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeyValueMutationKey() {
  return ['key-value', '/key-value', 'POST'] as const
}

export function getPostKeyValueMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['key-value']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['key-value']['post']>[0]
      options?: Parameters<(typeof client)['key-value']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['key-value'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeyValue<
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['key-value']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['key-value']['post']>[0]
          options?: Parameters<(typeof client)['key-value']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyValueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeyValueRedisIdQueryKey(params: Parameters<(typeof client)['key-value']>[0]) {
  return ['key-value', '/key-value/{redisId}', params] as const
}

export function getKeyValueRedisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: Parameters<ReturnType<(typeof client)['key-value']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeyValueRedisIdQueryKey>
  >({
    queryKey: getKeyValueRedisIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['key-value'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeyValueRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeyValueRedisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeyValueRedisIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeyValueRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeyValueRedisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeyValueRedisIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteKeyValueRedisIdMutationKey() {
  return ['key-value', '/key-value/{redisId}', 'DELETE'] as const
}

export function getDeleteKeyValueRedisIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['key-value']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['key-value']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['key-value']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeyValueRedisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['key-value'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeyValueRedisId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['key-value']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['key-value']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeyValueRedisIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchKeyValueRedisIdMutationKey() {
  return ['key-value', '/key-value/{redisId}', 'PATCH'] as const
}

export function getPatchKeyValueRedisIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['key-value']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['key-value']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['key-value']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchKeyValueRedisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['key-value'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchKeyValueRedisId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['key-value']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['key-value']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchKeyValueRedisIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeyValueRedisIdConnectionInfoQueryKey(
  params: Parameters<(typeof client)['key-value']>[0],
) {
  return ['key-value', '/key-value/{redisId}/connection-info', params] as const
}

export function getKeyValueRedisIdConnectionInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: Parameters<ReturnType<(typeof client)['key-value']>['connection-info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKeyValueRedisIdConnectionInfoQueryKey>
  >({
    queryKey: getKeyValueRedisIdConnectionInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['key-value'](params)['connection-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeyValueRedisIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeyValueRedisIdConnectionInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['connection-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKeyValueRedisIdConnectionInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKeyValueRedisIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeyValueRedisIdConnectionInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['connection-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKeyValueRedisIdConnectionInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostKeyValueRedisIdSuspendMutationKey() {
  return ['key-value', '/key-value/{redisId}/suspend', 'POST'] as const
}

export function getPostKeyValueRedisIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['key-value']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['key-value']>['suspend']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['key-value']>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyValueRedisIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['key-value'](params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeyValueRedisIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['key-value']>['suspend']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['key-value']>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyValueRedisIdSuspendMutationOptions<TError, TOnMutateResult>(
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

export function getPostKeyValueRedisIdResumeMutationKey() {
  return ['key-value', '/key-value/{redisId}/resume', 'POST'] as const
}

export function getPostKeyValueRedisIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['key-value']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['key-value']>['resume']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['key-value']>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyValueRedisIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['key-value'](params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeyValueRedisIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['key-value']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['key-value']>['resume']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['key-value']>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyValueRedisIdResumeMutationOptions<TError, TOnMutateResult>(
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

export function getRedisQueryKey(options?: Parameters<typeof client.redis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['redis', '/redis', keyArgs] as const
}

export function getRedisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redis.get>>['error'], null>,
>(options?: Parameters<typeof client.redis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRedisQueryKey>
  >({
    queryKey: getRedisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.redis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRedis<
  TData = Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRedisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.redis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRedisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRedis<
  TData = Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRedisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.redis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRedisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRedisMutationKey() {
  return ['redis', '/redis', 'POST'] as const
}

export function getPostRedisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.redis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.redis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.redis.post>[0]
      options?: Parameters<typeof client.redis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRedisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRedis<
  TError = Exclude<Awaited<ReturnType<typeof client.redis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.redis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.redis.post>[0]
          options?: Parameters<typeof client.redis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRedisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRedisRedisIdQueryKey(params: Parameters<typeof client.redis>[0]) {
  return ['redis', '/redis/{redisId}', params] as const
}

export function getRedisRedisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.redis>[0],
  options?: Parameters<ReturnType<typeof client.redis>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRedisRedisIdQueryKey>
  >({
    queryKey: getRedisRedisIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .redis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRedisRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedisRedisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRedisRedisIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRedisRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedisRedisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRedisRedisIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRedisRedisIdMutationKey() {
  return ['redis', '/redis/{redisId}', 'DELETE'] as const
}

export function getDeleteRedisRedisIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.redis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.redis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.redis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRedisRedisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redis(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRedisRedisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.redis>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.redis>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRedisRedisIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRedisRedisIdMutationKey() {
  return ['redis', '/redis/{redisId}', 'PATCH'] as const
}

export function getPatchRedisRedisIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.redis>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.redis>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.redis>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.redis>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRedisRedisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redis(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRedisRedisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.redis>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.redis>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRedisRedisIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRedisRedisIdConnectionInfoQueryKey(params: Parameters<typeof client.redis>[0]) {
  return ['redis', '/redis/{redisId}/connection-info', params] as const
}

export function getRedisRedisIdConnectionInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redis>[0],
  options?: Parameters<ReturnType<typeof client.redis>['connection-info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRedisRedisIdConnectionInfoQueryKey>
  >({
    queryKey: getRedisRedisIdConnectionInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .redis(params)
        ['connection-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRedisRedisIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedisRedisIdConnectionInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['connection-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRedisRedisIdConnectionInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRedisRedisIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRedisRedisIdConnectionInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['connection-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRedisRedisIdConnectionInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRedisRedisIdSuspendMutationKey() {
  return ['redis', '/redis/{redisId}/suspend', 'POST'] as const
}

export function getPostRedisRedisIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.redis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redis>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.redis>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.redis>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRedisRedisIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redis(params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRedisRedisIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.redis>['suspend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.redis>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRedisRedisIdSuspendMutationOptions<TError, TOnMutateResult>(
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

export function getPostRedisRedisIdResumeMutationKey() {
  return ['redis', '/redis/{redisId}/resume', 'POST'] as const
}

export function getPostRedisRedisIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.redis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.redis>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.redis>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.redis>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRedisRedisIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.redis(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRedisRedisIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.redis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.redis>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.redis>['resume']['post']>[0]
          options?: Parameters<ReturnType<typeof client.redis>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRedisRedisIdResumeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostgresQueryKey(options?: Parameters<typeof client.postgres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['postgres', '/postgres', keyArgs] as const
}

export function getPostgresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.get>>['error'], null>,
>(options?: Parameters<typeof client.postgres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresQueryKey>
  >({
    queryKey: getPostgresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.postgres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePostgres<
  TData = Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.postgres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostgresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostgres<
  TData = Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.postgres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostgresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPostgresMutationKey() {
  return ['postgres', '/postgres', 'POST'] as const
}

export function getPostPostgresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.postgres.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.postgres.post>[0]
      options?: Parameters<typeof client.postgres.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgres<
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.postgres.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.postgres.post>[0]
          options?: Parameters<typeof client.postgres.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostgresPostgresIdQueryKey(params: Parameters<typeof client.postgres>[0]) {
  return ['postgres', '/postgres/{postgresId}', params] as const
}

export function getPostgresPostgresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdQueryKey>
  >({
    queryKey: getPostgresPostgresIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostgresPostgresIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostgresPostgresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostgresPostgresIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePostgresPostgresIdMutationKey() {
  return ['postgres', '/postgres/{postgresId}', 'DELETE'] as const
}

export function getDeletePostgresPostgresIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postgres>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostgresPostgresIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostgresPostgresId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.postgres>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePostgresPostgresIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPostgresPostgresIdMutationKey() {
  return ['postgres', '/postgres/{postgresId}', 'PATCH'] as const
}

export function getPatchPostgresPostgresIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.postgres>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPostgresPostgresIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPostgresPostgresId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.postgres>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPostgresPostgresIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostgresPostgresIdConnectionInfoQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/connection-info', params] as const
}

export function getPostgresPostgresIdConnectionInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['connection-info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdConnectionInfoQueryKey>
  >({
    queryKey: getPostgresPostgresIdConnectionInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        ['connection-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdConnectionInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['connection-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdConnectionInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdConnectionInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['connection-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdConnectionInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostgresPostgresIdRecoveryQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/recovery', params] as const
}

export function getPostgresPostgresIdRecoveryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['recovery']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdRecoveryQueryKey>
  >({
    queryKey: getPostgresPostgresIdRecoveryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .recovery.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdRecovery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdRecoveryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['recovery']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdRecoveryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdRecovery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdRecoveryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['recovery']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdRecoveryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPostgresPostgresIdRecoveryMutationKey() {
  return ['postgres', '/postgres/{postgresId}/recovery', 'POST'] as const
}

export function getPostPostgresPostgresIdRecoveryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.postgres>['recovery']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['recovery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).recovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdRecovery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.postgres>['recovery']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['recovery']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdRecoveryMutationOptions<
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

export function getPostPostgresPostgresIdSuspendMutationKey() {
  return ['postgres', '/postgres/{postgresId}/suspend', 'POST'] as const
}

export function getPostPostgresPostgresIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postgres>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.postgres>['suspend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdSuspendMutationOptions<TError, TOnMutateResult>(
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

export function getPostPostgresPostgresIdResumeMutationKey() {
  return ['postgres', '/postgres/{postgresId}/resume', 'POST'] as const
}

export function getPostPostgresPostgresIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postgres>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.postgres>['resume']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdResumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostPostgresPostgresIdRestartMutationKey() {
  return ['postgres', '/postgres/{postgresId}/restart', 'POST'] as const
}

export function getPostPostgresPostgresIdRestartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['restart']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postgres>['restart']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['restart']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdRestart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['restart']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.postgres>['restart']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['restart']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdRestartMutationOptions<TError, TOnMutateResult>(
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

export function getPostPostgresPostgresIdFailoverMutationKey() {
  return ['postgres', '/postgres/{postgresId}/failover', 'POST'] as const
}

export function getPostPostgresPostgresIdFailoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['failover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['failover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postgres>['failover']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['failover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdFailoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).failover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdFailover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['failover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['failover']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.postgres>['failover']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['failover']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdFailoverMutationOptions<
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

export function getPostgresPostgresIdExportQueryKey(params: Parameters<typeof client.postgres>[0]) {
  return ['postgres', '/postgres/{postgresId}/export', params] as const
}

export function getPostgresPostgresIdExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdExportQueryKey>
  >({
    queryKey: getPostgresPostgresIdExportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdExportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdExportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPostgresPostgresIdExportMutationKey() {
  return ['postgres', '/postgres/{postgresId}/export', 'POST'] as const
}

export function getPostPostgresPostgresIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.postgres>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.postgres>['export']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdExportMutationOptions<TError, TOnMutateResult>(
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

export function getPostgresPostgresIdCredentialsQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/credentials', params] as const
}

export function getPostgresPostgresIdCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['credentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdCredentialsQueryKey>
  >({
    queryKey: getPostgresPostgresIdCredentialsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPostgresPostgresIdCredentialsMutationKey() {
  return ['postgres', '/postgres/{postgresId}/credentials', 'POST'] as const
}

export function getPostPostgresPostgresIdCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.postgres>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.postgres>['credentials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.postgres>['credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostgresPostgresIdCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.postgres(params).credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostgresPostgresIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.postgres>['credentials']['post']>[0]
          options?: Parameters<ReturnType<typeof client.postgres>['credentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostgresPostgresIdCredentialsMutationOptions<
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

export function getDeletePostgresPostgresIdCredentialsUsernameMutationKey() {
  return ['postgres', '/postgres/{postgresId}/credentials/{username}', 'DELETE'] as const
}

export function getDeletePostgresPostgresIdCredentialsUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  params2: Parameters<ReturnType<typeof client.postgres>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostgresPostgresIdCredentialsUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .postgres(params)
        .credentials(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostgresPostgresIdCredentialsUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.postgres>[0],
  params2: Parameters<ReturnType<typeof client.postgres>['credentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']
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
  const mutationDefaults = getDeletePostgresPostgresIdCredentialsUsernameMutationOptions<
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

export function getPostgresPostgresIdQueryProcessesQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/query/processes', params] as const
}

export function getPostgresPostgresIdQueryProcessesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['query']['processes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdQueryProcessesQueryKey>
  >({
    queryKey: getPostgresPostgresIdQueryProcessesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .query.processes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdQueryProcesses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryProcessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['processes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdQueryProcessesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdQueryProcesses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryProcessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['processes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdQueryProcessesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostgresPostgresIdQueryTopQueriesQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/query/top-queries', params] as const
}

export function getPostgresPostgresIdQueryTopQueriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['query']['top-queries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdQueryTopQueriesQueryKey>
  >({
    queryKey: getPostgresPostgresIdQueryTopQueriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .query['top-queries'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdQueryTopQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryTopQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['top-queries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdQueryTopQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdQueryTopQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryTopQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['top-queries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdQueryTopQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostgresPostgresIdQuerySizesQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/query/sizes', params] as const
}

export function getPostgresPostgresIdQuerySizesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['query']['sizes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdQuerySizesQueryKey>
  >({
    queryKey: getPostgresPostgresIdQuerySizesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .query.sizes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdQuerySizes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQuerySizesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['sizes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdQuerySizesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdQuerySizes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQuerySizesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['sizes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdQuerySizesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostgresPostgresIdQueryTableScansQueryKey(
  params: Parameters<typeof client.postgres>[0],
) {
  return ['postgres', '/postgres/{postgresId}/query/table-scans', params] as const
}

export function getPostgresPostgresIdQueryTableScansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: Parameters<ReturnType<typeof client.postgres>['query']['table-scans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostgresPostgresIdQueryTableScansQueryKey>
  >({
    queryKey: getPostgresPostgresIdQueryTableScansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .postgres(params)
        .query['table-scans'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostgresPostgresIdQueryTableScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryTableScansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['table-scans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostgresPostgresIdQueryTableScansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostgresPostgresIdQueryTableScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.postgres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostgresPostgresIdQueryTableScansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['table-scans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostgresPostgresIdQueryTableScansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}', params] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsQueryKey(options: Parameters<typeof client.environments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments', keyArgs] as const
}

export function getEnvironmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options: Parameters<typeof client.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsQueryKey>
  >({
    queryKey: getEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnvironmentsMutationKey() {
  return ['environments', '/environments', 'POST'] as const
}

export function getPostEnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.environments.post>[0]
      options?: Parameters<typeof client.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.environments.post>[0]
          options?: Parameters<typeof client.environments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsEnvironmentIdQueryKey(
  params: Parameters<typeof client.environments>[0],
) {
  return ['environments', '/environments/{environmentId}', params] as const
}

export function getEnvironmentsEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentIdQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvironmentsEnvironmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvironmentsEnvironmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEnvironmentsEnvironmentIdMutationKey() {
  return ['environments', '/environments/{environmentId}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEnvironmentsEnvironmentIdMutationOptions<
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

export function getPatchEnvironmentsEnvironmentIdMutationKey() {
  return ['environments', '/environments/{environmentId}', 'PATCH'] as const
}

export function getPatchEnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEnvironmentsEnvironmentIdMutationOptions<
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

export function getPostEnvironmentsEnvironmentIdResourcesMutationKey() {
  return ['environments', '/environments/{environmentId}/resources', 'POST'] as const
}

export function getPostEnvironmentsEnvironmentIdResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['resources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsEnvironmentIdResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironmentsEnvironmentIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['resources']['post']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['resources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvironmentsEnvironmentIdResourcesMutationOptions<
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

export function getDeleteEnvironmentsEnvironmentIdResourcesMutationKey() {
  return ['environments', '/environments/{environmentId}/resources', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentIdResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['resources']['delete']>[0]
      options: Parameters<ReturnType<typeof client.environments>['resources']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentIdResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).resources.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsEnvironmentIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.environments>['resources']['delete']>[0]
          options: Parameters<ReturnType<typeof client.environments>['resources']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEnvironmentsEnvironmentIdResourcesMutationOptions<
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

export function getEnvGroupsQueryKey(
  options?: Parameters<(typeof client)['env-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['env-groups', '/env-groups', keyArgs] as const
}

export function getEnvGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['env-groups']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['env-groups']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvGroupsQueryKey>
  >({
    queryKey: getEnvGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['env-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['env-groups']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['env-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnvGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnvGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['env-groups']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['env-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnvGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnvGroupsMutationKey() {
  return ['env-groups', '/env-groups', 'POST'] as const
}

export function getPostEnvGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['env-groups']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['env-groups']['post']>[0]
      options?: Parameters<(typeof client)['env-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['env-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['env-groups']['post']>[0]
          options?: Parameters<(typeof client)['env-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvGroupsEnvGroupIdQueryKey(
  params: Parameters<(typeof client)['env-groups']>[0],
) {
  return ['env-groups', '/env-groups/{envGroupId}', params] as const
}

export function getEnvGroupsEnvGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['env-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvGroupsEnvGroupIdQueryKey>
  >({
    queryKey: getEnvGroupsEnvGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['env-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvGroupsEnvGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsEnvGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['env-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvGroupsEnvGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvGroupsEnvGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsEnvGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['env-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvGroupsEnvGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEnvGroupsEnvGroupIdMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}', 'DELETE'] as const
}

export function getDeleteEnvGroupsEnvGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['env-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['env-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['env-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvGroupsEnvGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['env-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['env-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEnvGroupsEnvGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchEnvGroupsEnvGroupIdMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}', 'PATCH'] as const
}

export function getPatchEnvGroupsEnvGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['env-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['env-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['env-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvGroupsEnvGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['env-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['env-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEnvGroupsEnvGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostEnvGroupsEnvGroupIdServicesServiceIdMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}/services/{serviceId}', 'POST'] as const
}

export function getPostEnvGroupsEnvGroupIdServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvGroupsEnvGroupIdServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params)
        .services(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvGroupsEnvGroupIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']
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
  const mutationDefaults = getPostEnvGroupsEnvGroupIdServicesServiceIdMutationOptions<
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

export function getDeleteEnvGroupsEnvGroupIdServicesServiceIdMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}/services/{serviceId}', 'DELETE'] as const
}

export function getDeleteEnvGroupsEnvGroupIdServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvGroupsEnvGroupIdServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params)
        .services(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvGroupsEnvGroupIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']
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
  const mutationDefaults = getDeleteEnvGroupsEnvGroupIdServicesServiceIdMutationOptions<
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

export function getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
) {
  return ['env-groups', '/env-groups/{envGroupId}/env-vars/{envVarKey}', params, params2] as const
}

export function getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey>
  >({
    queryKey: getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['env-groups'](params)
        ['env-vars'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}/env-vars/{envVarKey}', 'PUT'] as const
}

export function getPutEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params)
        ['env-vars'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']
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
  const mutationDefaults = getPutEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationOptions<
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

export function getDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}/env-vars/{envVarKey}', 'DELETE'] as const
}

export function getDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params)
        ['env-vars'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']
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
  const mutationDefaults = getDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationOptions<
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

export function getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
) {
  return [
    'env-groups',
    '/env-groups/{envGroupId}/secret-files/{envVarKey}',
    params,
    params2,
  ] as const
}

export function getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey>
  >({
    queryKey: getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['env-groups'](params)
        ['secret-files'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}/secret-files/{envVarKey}', 'PUT'] as const
}

export function getPutEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params)
        ['secret-files'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']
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
  const mutationDefaults = getPutEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationOptions<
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

export function getDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}/secret-files/{envVarKey}', 'DELETE'] as const
}

export function getDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['env-groups'](params)
        ['secret-files'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['env-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']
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
  const mutationDefaults = getDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationOptions<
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

export function getMaintenanceQueryKey(options?: Parameters<typeof client.maintenance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maintenance', '/maintenance', keyArgs] as const
}

export function getMaintenanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(options?: Parameters<typeof client.maintenance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMaintenanceQueryKey>
  >({
    queryKey: getMaintenanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maintenance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMaintenance<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.maintenance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMaintenanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMaintenance<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.maintenance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMaintenanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMaintenanceMaintenanceRunIDQueryKey(
  params: Parameters<typeof client.maintenance>[0],
) {
  return ['maintenance', '/maintenance/{maintenanceRunID}', params] as const
}

export function getMaintenanceMaintenanceRunIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: Parameters<ReturnType<typeof client.maintenance>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMaintenanceMaintenanceRunIDQueryKey>
  >({
    queryKey: getMaintenanceMaintenanceRunIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .maintenance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMaintenanceMaintenanceRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMaintenanceMaintenanceRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maintenance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMaintenanceMaintenanceRunIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMaintenanceMaintenanceRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMaintenanceMaintenanceRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maintenance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMaintenanceMaintenanceRunIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMaintenanceMaintenanceRunIDMutationKey() {
  return ['maintenance', '/maintenance/{maintenanceRunID}', 'PATCH'] as const
}

export function getPatchMaintenanceMaintenanceRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.maintenance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.maintenance>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.maintenance>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMaintenanceMaintenanceRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMaintenanceMaintenanceRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maintenance>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.maintenance>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.maintenance>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMaintenanceMaintenanceRunIDMutationOptions<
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

export function getPostMaintenanceMaintenanceRunIDTriggerMutationKey() {
  return ['maintenance', '/maintenance/{maintenanceRunID}/trigger', 'POST'] as const
}

export function getPostMaintenanceMaintenanceRunIDTriggerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.maintenance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maintenance>['trigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.maintenance>['trigger']['post']>[0]
      options?: Parameters<ReturnType<typeof client.maintenance>['trigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMaintenanceMaintenanceRunIDTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maintenance(params).trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMaintenanceMaintenanceRunIDTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.maintenance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maintenance>['trigger']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.maintenance>['trigger']['post']>[0]
          options?: Parameters<ReturnType<typeof client.maintenance>['trigger']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMaintenanceMaintenanceRunIDTriggerMutationOptions<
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

export function getBuildSourcesQueryKey(
  options?: Parameters<(typeof client)['build-sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['build-sources', '/build-sources', keyArgs] as const
}

export function getBuildSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['build-sources']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['build-sources']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesQueryKey>
  >({
    queryKey: getBuildSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['build-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBuildSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBuildSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['build-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBuildSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBuildSourcesMutationKey() {
  return ['build-sources', '/build-sources', 'POST'] as const
}

export function getPostBuildSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['build-sources']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['build-sources']['post']>[0]
      options?: Parameters<(typeof client)['build-sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuildSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuildSources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['build-sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['build-sources']['post']>[0]
          options?: Parameters<(typeof client)['build-sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuildSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBuildSourcesBuildSourceIdQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
) {
  return ['build-sources', '/build-sources/{buildSourceId}', params] as const
}

export function getBuildSourcesBuildSourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBuildSourcesBuildSourceIdMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}', 'DELETE'] as const
}

export function getDeleteBuildSourcesBuildSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['build-sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['build-sources']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['build-sources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBuildSourcesBuildSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBuildSourcesBuildSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['build-sources']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['build-sources']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBuildSourcesBuildSourceIdMutationOptions<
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

export function getPatchBuildSourcesBuildSourceIdMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}', 'PATCH'] as const
}

export function getPatchBuildSourcesBuildSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['build-sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['build-sources']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['build-sources']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBuildSourcesBuildSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBuildSourcesBuildSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['build-sources']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['build-sources']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBuildSourcesBuildSourceIdMutationOptions<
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

export function getBuildSourcesBuildSourceIdBuildsQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['build-sources', '/build-sources/{buildSourceId}/builds', params, keyArgs] as const
}

export function getBuildSourcesBuildSourceIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdBuildsQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params).builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBuildSourcesBuildSourceIdBuildsMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/builds', 'POST'] as const
}

export function getPostBuildSourcesBuildSourceIdBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['build-sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuildSourcesBuildSourceIdBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params).builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuildSourcesBuildSourceIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBuildSourcesBuildSourceIdBuildsMutationOptions<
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

export function getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0],
) {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/builds/{buildId}',
    params,
    params2,
  ] as const
}

export function getBuildSourcesBuildSourceIdBuildsBuildIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params)
        .builds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceIdBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdBuildsBuildIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceIdBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdBuildsBuildIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBuildSourcesBuildSourceIdEnvVarsQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['build-sources', '/build-sources/{buildSourceId}/env-vars', params, keyArgs] as const
}

export function getBuildSourcesBuildSourceIdEnvVarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdEnvVarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params)['env-vars'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceIdEnvVars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdEnvVarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceIdEnvVars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdEnvVarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBuildSourcesBuildSourceIdEnvVarsMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/env-vars', 'PUT'] as const
}

export function getPutBuildSourcesBuildSourceIdEnvVarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['build-sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBuildSourcesBuildSourceIdEnvVarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)['env-vars'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBuildSourcesBuildSourceIdEnvVars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBuildSourcesBuildSourceIdEnvVarsMutationOptions<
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

export function getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
) {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
    params,
    params2,
  ] as const
}

export function getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params)
        ['env-vars'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/env-vars/{envVarKey}', 'PUT'] as const
}

export function getPutBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)
        ['env-vars'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']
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
  const mutationDefaults = getPutBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationOptions<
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

export function getDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/env-vars/{envVarKey}', 'DELETE'] as const
}

export function getDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)
        ['env-vars'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']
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
  const mutationDefaults = getDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationOptions<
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

export function getBuildSourcesBuildSourceIdSecretFilesQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['build-sources', '/build-sources/{buildSourceId}/secret-files', params, keyArgs] as const
}

export function getBuildSourcesBuildSourceIdSecretFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdSecretFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params)['secret-files'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceIdSecretFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdSecretFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceIdSecretFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdSecretFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBuildSourcesBuildSourceIdSecretFilesMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/secret-files', 'PUT'] as const
}

export function getPutBuildSourcesBuildSourceIdSecretFilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['build-sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBuildSourcesBuildSourceIdSecretFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)['secret-files'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutBuildSourcesBuildSourceIdSecretFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['build-sources']>['secret-files']['put']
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
  const mutationDefaults = getPutBuildSourcesBuildSourceIdSecretFilesMutationOptions<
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

export function getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
) {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    params,
    params2,
  ] as const
}

export function getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey>
  >({
    queryKey: getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['build-sources'](params)
        ['secret-files'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationKey() {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    'PUT',
  ] as const
}

export function getPutBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)
        ['secret-files'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']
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
  const mutationDefaults = getPutBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationOptions<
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

export function getDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationKey() {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    'DELETE',
  ] as const
}

export function getDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)
        ['secret-files'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']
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
  const mutationDefaults = getDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationOptions<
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

export function getPostBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationKey() {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
    'POST',
  ] as const
}

export function getPostBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)
        ['env-groups'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuildSourcesBuildSourceIdEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']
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
  const mutationDefaults = getPostBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationOptions<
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

export function getDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationKey() {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['build-sources'](params)
        ['env-groups'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['build-sources']>[0],
  params2: Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']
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
  const mutationDefaults = getDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationOptions<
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

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhookId}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdEventsQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhookId}/events', params, keyArgs] as const
}

export function getWebhooksWebhookIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
  >({
    queryKey: getWebhooksWebhookIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhooksWebhookIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksWebhookIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workflows.post>[0]
          options?: Parameters<typeof client.workflows.post>[1]
        },
        TOnMutateResult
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

export function getWorkflowsWorkflowIdQueryKey(params: Parameters<typeof client.workflows>[0]) {
  return ['workflows', '/workflows/{workflowId}', params] as const
}

export function getWorkflowsWorkflowIdQueryOptions<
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
    ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getWorkflowsWorkflowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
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
      ...getWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}', 'DELETE'] as const
}

export function getDeleteWorkflowsWorkflowIdMutationOptions<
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
    mutationKey: getDeleteWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}', 'PATCH'] as const
}

export function getPatchWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getWorkflowversionsQueryKey(
  options?: Parameters<typeof client.workflowversions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflowversions', '/workflowversions', keyArgs] as const
}

export function getWorkflowversionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.get>>['error'], null>,
>(options?: Parameters<typeof client.workflowversions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowversionsQueryKey>
  >({
    queryKey: getWorkflowversionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflowversions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowversions<
  TData = Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowversionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflowversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkflowversionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflowversions<
  TData = Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowversionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflowversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkflowversionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWorkflowversionsMutationKey() {
  return ['workflowversions', '/workflowversions', 'POST'] as const
}

export function getPostWorkflowversionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflowversions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workflowversions.post>[0]
      options?: Parameters<typeof client.workflowversions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowversionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflowversions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkflowversions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workflowversions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workflowversions.post>[0]
          options?: Parameters<typeof client.workflowversions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkflowversionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkflowversionsWorkflowVersionIdQueryKey(
  params: Parameters<typeof client.workflowversions>[0],
) {
  return ['workflowversions', '/workflowversions/{workflowVersionId}', params] as const
}

export function getWorkflowversionsWorkflowVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflowversions>[0],
  options?: Parameters<ReturnType<typeof client.workflowversions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowversionsWorkflowVersionIdQueryKey>
  >({
    queryKey: getWorkflowversionsWorkflowVersionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflowversions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowversionsWorkflowVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflowversions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowversionsWorkflowVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflowversions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkflowversionsWorkflowVersionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkflowversionsWorkflowVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflowversions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowversionsWorkflowVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflowversions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkflowversionsWorkflowVersionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksQueryKey>
  >({
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTasksTaskIdQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}', params] as const
}

export function getTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdQueryKey>
  >({
    queryKey: getTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskRunsQueryKey(options?: Parameters<(typeof client)['task-runs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task-runs', '/task-runs', keyArgs] as const
}

export function getTaskRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['task-runs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['task-runs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskRunsQueryKey>
  >({
    queryKey: getTaskRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['task-runs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['task-runs']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['task-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['task-runs']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['task-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaskRunsMutationKey() {
  return ['task-runs', '/task-runs', 'POST'] as const
}

export function getPostTaskRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['task-runs']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['task-runs']['post']>[0]
      options?: Parameters<(typeof client)['task-runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['task-runs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['task-runs']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['task-runs']['post']>[0]
          options?: Parameters<(typeof client)['task-runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskRunsEventsQueryKey(
  options: Parameters<(typeof client)['task-runs']['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task-runs', '/task-runs/events', keyArgs] as const
}

export function getTaskRunsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['task-runs']['events']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskRunsEventsQueryKey>
  >({
    queryKey: getTaskRunsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['task-runs'].events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskRunsEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskRunsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['task-runs']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTaskRunsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskRunsEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskRunsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['task-runs']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTaskRunsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskRunsTaskRunIdQueryKey(params: Parameters<(typeof client)['task-runs']>[0]) {
  return ['task-runs', '/task-runs/{taskRunId}', params] as const
}

export function getTaskRunsTaskRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['task-runs']>[0],
  options?: Parameters<ReturnType<(typeof client)['task-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskRunsTaskRunIdQueryKey>
  >({
    queryKey: getTaskRunsTaskRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['task-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskRunsTaskRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['task-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskRunsTaskRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['task-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskRunsTaskRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskRunsTaskRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['task-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskRunsTaskRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['task-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskRunsTaskRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTaskRunsTaskRunIdMutationKey() {
  return ['task-runs', '/task-runs/{taskRunId}', 'DELETE'] as const
}

export function getDeleteTaskRunsTaskRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['task-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['task-runs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['task-runs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTaskRunsTaskRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['task-runs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTaskRunsTaskRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['task-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['task-runs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['task-runs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTaskRunsTaskRunIdMutationOptions<TError, TOnMutateResult>(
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

export function getFlowsQueryKey(options?: Parameters<typeof client.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flows', '/flows', keyArgs] as const
}

export function getFlowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(options?: Parameters<typeof client.flows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFlowsQueryKey>
  >({
    queryKey: getFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFlows<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlows<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFlowsFlowIdQueryKey(params: Parameters<typeof client.flows>[0]) {
  return ['flows', '/flows/{flowId}', params] as const
}

export function getFlowsFlowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.flows>[0],
  options?: Parameters<ReturnType<typeof client.flows>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFlowsFlowIdQueryKey>
  >({
    queryKey: getFlowsFlowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFlowsFlowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.flows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsFlowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlowsFlowIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlowsFlowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.flows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsFlowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlowsFlowIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFlowRunsQueryKey(options?: Parameters<(typeof client)['flow-runs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flow-runs', '/flow-runs', keyArgs] as const
}

export function getFlowRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['flow-runs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFlowRunsQueryKey>
  >({
    queryKey: getFlowRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['flow-runs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFlowRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['flow-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlowRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlowRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['flow-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlowRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFlowRunsMutationKey() {
  return ['flow-runs', '/flow-runs', 'POST'] as const
}

export function getPostFlowRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['flow-runs']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['flow-runs']['post']>[0]
      options?: Parameters<(typeof client)['flow-runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFlowRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['flow-runs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFlowRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['flow-runs']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['flow-runs']['post']>[0]
          options?: Parameters<(typeof client)['flow-runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFlowRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFlowRunsFlowRunIdQueryKey(params: Parameters<(typeof client)['flow-runs']>[0]) {
  return ['flow-runs', '/flow-runs/{flowRunId}', params] as const
}

export function getFlowRunsFlowRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: Parameters<ReturnType<(typeof client)['flow-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFlowRunsFlowRunIdQueryKey>
  >({
    queryKey: getFlowRunsFlowRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['flow-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFlowRunsFlowRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlowRunsFlowRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlowRunsFlowRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlowRunsFlowRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFlowRunsFlowRunIdMutationKey() {
  return ['flow-runs', '/flow-runs/{flowRunId}', 'DELETE'] as const
}

export function getDeleteFlowRunsFlowRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['flow-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['flow-runs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['flow-runs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFlowRunsFlowRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['flow-runs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFlowRunsFlowRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['flow-runs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['flow-runs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFlowRunsFlowRunIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostFlowRunsFlowRunIdSignalsChannelNameMutationKey() {
  return ['flow-runs', '/flow-runs/{flowRunId}/signals/{channelName}', 'POST'] as const
}

export function getPostFlowRunsFlowRunIdSignalsChannelNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['signals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFlowRunsFlowRunIdSignalsChannelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['flow-runs'](params).signals(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFlowRunsFlowRunIdSignalsChannelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['signals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']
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
  const mutationDefaults = getPostFlowRunsFlowRunIdSignalsChannelNameMutationOptions<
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

export function getFlowRunsFlowRunIdStepsQueryKey(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flow-runs', '/flow-runs/{flowRunId}/steps', params, keyArgs] as const
}

export function getFlowRunsFlowRunIdStepsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFlowRunsFlowRunIdStepsQueryKey>
  >({
    queryKey: getFlowRunsFlowRunIdStepsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['flow-runs'](params).steps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFlowRunsFlowRunIdSteps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdStepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFlowRunsFlowRunIdStepsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFlowRunsFlowRunIdSteps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdStepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFlowRunsFlowRunIdStepsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFlowRunsFlowRunIdStepsStepSeqQueryKey(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flow-runs', '/flow-runs/{flowRunId}/steps/{stepSeq}', params, params2, keyArgs] as const
}

export function getFlowRunsFlowRunIdStepsStepSeqQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqQueryKey>
  >({
    queryKey: getFlowRunsFlowRunIdStepsStepSeqQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['flow-runs'](params)
        .steps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFlowRunsFlowRunIdStepsStepSeq<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFlowRunsFlowRunIdStepsStepSeqQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFlowRunsFlowRunIdStepsStepSeq<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFlowRunsFlowRunIdStepsStepSeqQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0],
) {
  return [
    'flow-runs',
    '/flow-runs/{flowRunId}/steps/{stepSeq}/attempts/{attempt}',
    params,
    params2,
    params3,
  ] as const
}

export function getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey>
  >({
    queryKey: getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['flow-runs'](params)
        .steps(params2)
        .attempts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryOptions<TData, TError>(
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

export function useSuspenseFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['flow-runs']>[0],
  params2: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryOptions<TData, TError>(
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

export function getSandboxesQueryKey(options: Parameters<typeof client.sandboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes', keyArgs] as const
}

export function getSandboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(options: Parameters<typeof client.sandboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesQueryKey>
  >({
    queryKey: getSandboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandboxes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sandboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSandboxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sandboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSandboxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSandboxesMutationKey() {
  return ['sandboxes', '/sandboxes', 'POST'] as const
}

export function getPostSandboxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sandboxes.post>[0]
      options?: Parameters<typeof client.sandboxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sandboxes.post>[0]
          options?: Parameters<typeof client.sandboxes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSandboxGroupsQueryKey(
  options: Parameters<(typeof client)['sandbox-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox-groups', '/sandbox-groups', keyArgs] as const
}

export function getSandboxGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['sandbox-groups']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsQueryKey>
  >({
    queryKey: getSandboxGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['sandbox-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSandboxGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandboxGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['sandbox-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSandboxGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSandboxGroupsMutationKey() {
  return ['sandbox-groups', '/sandbox-groups', 'POST'] as const
}

export function getPostSandboxGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sandbox-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['sandbox-groups']['post']>[0]
      options?: Parameters<(typeof client)['sandbox-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sandbox-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['sandbox-groups']['post']>[0]
          options?: Parameters<(typeof client)['sandbox-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSandboxesSandboxIdQueryKey(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxId}', params, keyArgs] as const
}

export function getSandboxesSandboxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesSandboxIdQueryKey>
  >({
    queryKey: getSandboxesSandboxIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxesSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesSandboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSandboxesSandboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandboxesSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesSandboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSandboxesSandboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSandboxesSandboxIdExecsQueryKey(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxId}/execs', params, keyArgs] as const
}

export function getSandboxesSandboxIdExecsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesSandboxIdExecsQueryKey>
  >({
    queryKey: getSandboxesSandboxIdExecsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandboxes(params)
        .execs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxesSandboxIdExecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesSandboxIdExecsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxesSandboxIdExecsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxesSandboxIdExecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesSandboxIdExecsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxesSandboxIdExecsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxesSandboxIdExecsExecIdQueryKey(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['execs']>[0],
) {
  return ['sandboxes', '/sandboxes/{sandboxId}/execs/{execId}', params, params2] as const
}

export function getSandboxesSandboxIdExecsExecIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['execs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesSandboxIdExecsExecIdQueryKey>
  >({
    queryKey: getSandboxesSandboxIdExecsExecIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandboxes(params)
        .execs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxesSandboxIdExecsExecId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['execs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesSandboxIdExecsExecIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxesSandboxIdExecsExecIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxesSandboxIdExecsExecId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['execs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxesSandboxIdExecsExecIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxesSandboxIdExecsExecIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSandboxesSandboxIdTerminateMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxId}/terminate', 'POST'] as const
}

export function getPostSandboxesSandboxIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['terminate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandboxes>['terminate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['terminate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIdTerminate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['terminate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sandboxes>['terminate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sandboxes>['terminate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIdTerminateMutationOptions<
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

export function getPostSandboxesSandboxIdSuspendMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxId}/suspend', 'POST'] as const
}

export function getPostSandboxesSandboxIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandboxes>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sandboxes>['suspend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sandboxes>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIdSuspendMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxesSandboxIdSnapshotsMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxId}/snapshots', 'POST'] as const
}

export function getPostSandboxesSandboxIdSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIdSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIdSnapshotsMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
) {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}', params] as const
}

export function getSandboxGroupsSandboxGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSandboxGroupsSandboxGroupIdMutationKey() {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}', 'PATCH'] as const
}

export function getPatchSandboxGroupsSandboxGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sandbox-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sandbox-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSandboxGroupsSandboxGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSandboxGroupsSandboxGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['sandbox-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSandboxGroupsSandboxGroupIdMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdCredentialsQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
) {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/credentials', params] as const
}

export function getSandboxGroupsSandboxGroupIdCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdCredentialsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params).credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSandboxGroupsSandboxGroupIdCredentialsMutationKey() {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/credentials', 'POST'] as const
}

export function getPostSandboxGroupsSandboxGroupIdCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sandbox-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxGroupsSandboxGroupIdCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params).credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxGroupsSandboxGroupIdCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']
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
  const mutationDefaults = getPostSandboxGroupsSandboxGroupIdCredentialsMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    params,
    params2,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .credentials(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdCredentialsCredentialId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdCredentialsCredentialId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationKey() {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    'DELETE',
  ] as const
}

export function getDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .credentials(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']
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
    getDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationOptions<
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

export function getPatchSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationKey() {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    'PATCH',
  ] as const
}

export function getPatchSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .credentials(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSandboxGroupsSandboxGroupIdCredentialsCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']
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
    getPatchSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/versions',
    params,
    params2,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['sandbox-groups']>['credentials']
          >['versions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .credentials(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['sandbox-groups']>['credentials']
              >['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['sandbox-groups']>['credentials']
              >['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreMutationKey() {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/restore',
    'POST',
  ] as const
}

export function getPostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['sandbox-groups']>['credentials']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .credentials(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['sandbox-groups']>['credentials']
              >['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['sandbox-groups']>['credentials']
            >['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['sandbox-groups']>['credentials']
            >['restore']['post']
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
    getPostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdBuildsQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/builds', params, keyArgs] as const
}

export function getSandboxGroupsSandboxGroupIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params).builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSandboxGroupsSandboxGroupIdBuildsMutationKey() {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/builds', 'POST'] as const
}

export function getPostSandboxGroupsSandboxGroupIdBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sandbox-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxGroupsSandboxGroupIdBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params).builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxGroupsSandboxGroupIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxGroupsSandboxGroupIdBuildsMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/builds/{buildId}',
    params,
    params2,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .builds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSandboxGroupsSandboxGroupIdBuildsBuildIdMutationKey() {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/builds/{buildId}', 'DELETE'] as const
}

export function getDeleteSandboxGroupsSandboxGroupIdBuildsBuildIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSandboxGroupsSandboxGroupIdBuildsBuildIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .builds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxGroupsSandboxGroupIdBuildsBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']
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
  const mutationDefaults = getDeleteSandboxGroupsSandboxGroupIdBuildsBuildIdMutationOptions<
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

export function getSandboxGroupsSandboxGroupIdSnapshotsQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/snapshots', params, keyArgs] as const
}

export function getSandboxGroupsSandboxGroupIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdSnapshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params).snapshots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey>
  >({
    queryKey: getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .snapshots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxGroupsSandboxGroupIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxGroupsSandboxGroupIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdMutationKey() {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
    'DELETE',
  ] as const
}

export function getDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sandbox-groups'](params)
        .snapshots(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sandbox-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']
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
  const mutationDefaults = getDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdMutationOptions<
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

export function getPostSandboxesSandboxIdRunsOperationTokenMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxId}/runs/{operation}/token', 'POST'] as const
}

export function getPostSandboxesSandboxIdRunsOperationTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIdRunsOperationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).runs(params2).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIdRunsOperationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']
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
  const mutationDefaults = getPostSandboxesSandboxIdRunsOperationTokenMutationOptions<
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

export function getPostSandboxesSandboxIdFilesOperationTokenMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxId}/files/{operation}/token', 'POST'] as const
}

export function getPostSandboxesSandboxIdFilesOperationTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIdFilesOperationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandboxes(params)
        .files(params2)
        .token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIdFilesOperationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandboxes>[0],
  params2: Parameters<ReturnType<typeof client.sandboxes>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']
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
  const mutationDefaults = getPostSandboxesSandboxIdFilesOperationTokenMutationOptions<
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
