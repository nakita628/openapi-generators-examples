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

export function getBlueprintsQueryOptions(options?: Parameters<typeof client.blueprints.get>[0]) {
  return {
    queryKey: getBlueprintsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blueprints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBlueprints<
  TData = Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
          ReturnType<typeof getBlueprintsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blueprints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlueprintsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blueprints.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owners>['members']>[0]>,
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
      const { data, error } = await client
        .owners(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owners>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.owners>['members']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owners>['members']>[0]>,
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
      const { data, error } = await client
        .owners(toValue(params))
        .members(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owners>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.owners>['members']>['patch']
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

export function getBlueprintsBlueprintIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
) {
  return ['blueprints', '/blueprints/{blueprintId}', toValue(params)] as const
}

export function getBlueprintsBlueprintIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: Parameters<ReturnType<typeof client.blueprints>['get']>[0],
) {
  return {
    queryKey: computed(() => getBlueprintsBlueprintIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blueprints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBlueprintsBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlueprintsBlueprintIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlueprintsBlueprintIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blueprints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>) {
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
      const { data, error } = await client.blueprints(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>) {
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
      const { data, error } = await client.blueprints(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blueprints', '/blueprints/{blueprintId}/syncs', toValue(params), keyArgs] as const
}

export function getBlueprintsBlueprintIdSyncsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlueprintsBlueprintIdSyncsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .blueprints(toValue(params))
        .syncs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.blueprints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlueprintsBlueprintIdSyncsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBlueprintsBlueprintIdSyncsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .blueprints(toValue(params))
          .syncs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDedicatedIpsQueryOptions(
  options: Parameters<(typeof client)['dedicated-ips']['get']>[0],
) {
  return {
    queryKey: getDedicatedIpsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['dedicated-ips'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDedicatedIpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dedicated-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDedicatedIpsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['dedicated-ips'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>,
) {
  return ['dedicated-ips', '/dedicated-ips/{dedicatedIpId}', toValue(params)] as const
}

export function getDedicatedIpsDedicatedIpIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDedicatedIpsDedicatedIpIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['dedicated-ips'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDedicatedIpsDedicatedIpIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDedicatedIpsDedicatedIpIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['dedicated-ips'](toValue(params)).get({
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

export function getDeleteDedicatedIpsDedicatedIpIdMutationKey() {
  return ['dedicated-ips', '/dedicated-ips/{dedicatedIpId}', 'DELETE'] as const
}

export function getDeleteDedicatedIpsDedicatedIpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>) {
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
      const { data, error } = await client['dedicated-ips'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>) {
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
      const { data, error } = await client['dedicated-ips'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['dedicated-ips']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDisksQueryOptions(options?: Parameters<typeof client.disks.get>[0]) {
  return {
    queryKey: getDisksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.disks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDisks<
  TData = Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
          ReturnType<typeof getDisksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.disks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDisksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.disks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.disks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.disks.post>[0]
            options?: Parameters<typeof client.disks.post>[1]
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

export function getDisksDiskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
) {
  return ['disks', '/disks/{diskId}', toValue(params)] as const
}

export function getDisksDiskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: Parameters<ReturnType<typeof client.disks>['get']>[0],
) {
  return {
    queryKey: computed(() => getDisksDiskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .disks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDisksDiskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDisksDiskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDisksDiskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .disks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDisksDiskIdMutationKey() {
  return ['disks', '/disks/{diskId}', 'DELETE'] as const
}

export function getDeleteDisksDiskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>) {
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
      const { data, error } = await client.disks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDisksDiskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>) {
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
      const { data, error } = await client.disks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDisksDiskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDisksDiskIdSnapshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
) {
  return ['disks', '/disks/{diskId}/snapshots', toValue(params)] as const
}

export function getDisksDiskIdSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: Parameters<ReturnType<typeof client.disks>['snapshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getDisksDiskIdSnapshotsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .disks(toValue(params))
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDisksDiskIdSnapshotsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDisksDiskIdSnapshotsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .disks(toValue(params))
          .snapshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>) {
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
      const { data, error } = await client
        .disks(toValue(params))
        .snapshots.restore.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.disks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOwnersQueryKey(options?: Parameters<typeof client.owners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['owners', '/owners', keyArgs] as const
}

export function getOwnersQueryOptions(options?: Parameters<typeof client.owners.get>[0]) {
  return {
    queryKey: getOwnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.owners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOwners<
  TData = Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.owners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
          ReturnType<typeof getOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.owners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOwnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.owners.get({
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

export function getOwnersOwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
) {
  return ['owners', '/owners/{ownerId}', toValue(params)] as const
}

export function getOwnersOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: Parameters<ReturnType<typeof client.owners>['get']>[0],
) {
  return {
    queryKey: computed(() => getOwnersOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnersOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnersOwnerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOwnersOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOwnersOwnerIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
) {
  return ['owners', '/owners/{ownerId}/members', toValue(params)] as const
}

export function getOwnersOwnerIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: Parameters<ReturnType<typeof client.owners>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOwnersOwnerIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owners(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnersOwnerIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOwnersOwnerIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owners(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOwnersOwnerIdAuditLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['owners', '/owners/{ownerId}/audit-logs', toValue(params), keyArgs] as const
}

export function getOwnersOwnerIdAuditLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getOwnersOwnerIdAuditLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owners(toValue(params))
        ['audit-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.owners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnersOwnerIdAuditLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOwnersOwnerIdAuditLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owners(toValue(params))
          ['audit-logs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrgIdAuditLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{orgId}/audit-logs', toValue(params), keyArgs] as const
}

export function getOrganizationsOrgIdAuditLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdAuditLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['audit-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdAuditLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdAuditLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          ['audit-logs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationSettingsOwnersOwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['notification-settings']['owners']>[0]>,
) {
  return [
    'notification-settings',
    '/notification-settings/owners/{ownerId}',
    toValue(params),
  ] as const
}

export function getNotificationSettingsOwnersOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['notification-settings']['owners']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['notification-settings']['owners']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationSettingsOwnersOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['notification-settings']
        .owners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['notification-settings']['owners']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationSettingsOwnersOwnerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationSettingsOwnersOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['notification-settings']
          .owners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['notification-settings']['owners']>[0]>) {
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
        .owners(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['notification-settings']['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNotificationSettingsOverridesQueryOptions(
  options?: Parameters<(typeof client)['notification-settings']['overrides']['get']>[0],
) {
  return {
    queryKey: getNotificationSettingsOverridesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['notification-settings'].overrides.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationSettingsOverridesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getNotificationSettingsOverridesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['notification-settings'].overrides.get({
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

export function getNotificationSettingsOverridesServicesServiceIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['notification-settings']['overrides']['services']>[0]
  >,
) {
  return [
    'notification-settings',
    '/notification-settings/overrides/services/{serviceId}',
    toValue(params),
  ] as const
}

export function getNotificationSettingsOverridesServicesServiceIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['notification-settings']['overrides']['services']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNotificationSettingsOverridesServicesServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['notification-settings'].overrides
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['notification-settings']['overrides']['services']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationSettingsOverridesServicesServiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationSettingsOverridesServicesServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['notification-settings'].overrides
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['notification-settings']['overrides']['services']>[0]
  >,
) {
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
        .services(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['notification-settings']['overrides']['services']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['notification-settings']['overrides']['services']
                >['patch']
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
        { mutationFn?: unknown }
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

export function getRegistrycredentialsQueryOptions(
  options?: Parameters<typeof client.registrycredentials.get>[0],
) {
  return {
    queryKey: getRegistrycredentialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registrycredentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.registrycredentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.registrycredentials.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrycredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrycredentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistrycredentialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registrycredentials.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>,
) {
  return [
    'registrycredentials',
    '/registrycredentials/{registryCredentialId}',
    toValue(params),
  ] as const
}

export function getRegistrycredentialsRegistryCredentialIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>,
  options?: Parameters<ReturnType<typeof client.registrycredentials>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistrycredentialsRegistryCredentialIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registrycredentials(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrycredentialsRegistryCredentialIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRegistrycredentialsRegistryCredentialIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registrycredentials(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>) {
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
      const { data, error } = await client
        .registrycredentials(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>) {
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
      const { data, error } = await client.registrycredentials(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.registrycredentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getServicesQueryOptions(options?: Parameters<typeof client.services.get>[0]) {
  return {
    queryKey: getServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          ReturnType<typeof getServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.services.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.services.post>[0]
            options?: Parameters<typeof client.services.post>[1]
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

export function getServicesServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
) {
  return ['services', '/services/{serviceId}', toValue(params)] as const
}

export function getServicesServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServicesServiceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).cache.purge.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/deploys', toValue(params), keyArgs] as const
}

export function getServicesServiceIdDeploysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdDeploysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .deploys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdDeploysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdDeploysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .deploys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).deploys.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['deploys']>[0]>,
) {
  return [
    'services',
    '/services/{serviceId}/deploys/{deployId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getServicesServiceIdDeploysDeployIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['deploys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdDeploysDeployIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .deploys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['deploys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdDeploysDeployIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdDeploysDeployIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .deploys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['deploys']>[0]>,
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
        .services(toValue(params))
        .deploys(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['deploys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).rollback.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/env-vars', toValue(params), keyArgs] as const
}

export function getServicesServiceIdEnvVarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdEnvVarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['env-vars'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdEnvVarsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdEnvVarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['env-vars'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params))['env-vars'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
) {
  return [
    'services',
    '/services/{serviceId}/env-vars/{envVarKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getServicesServiceIdEnvVarsEnvVarKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdEnvVarsEnvVarKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['env-vars'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdEnvVarsEnvVarKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdEnvVarsEnvVarKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['env-vars'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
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
      const { data, error } = await client
        .services(toValue(params))
        ['env-vars'](toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.services>['env-vars']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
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
        .services(toValue(params))
        ['env-vars'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['env-vars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/secret-files', toValue(params), keyArgs] as const
}

export function getServicesServiceIdSecretFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdSecretFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['secret-files'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdSecretFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdSecretFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['secret-files'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client
        .services(toValue(params))
        ['secret-files'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
) {
  return [
    'services',
    '/services/{serviceId}/secret-files/{envVarKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getServicesServiceIdSecretFilesEnvVarKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdSecretFilesEnvVarKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['secret-files'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdSecretFilesEnvVarKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdSecretFilesEnvVarKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['secret-files'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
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
        .services(toValue(params))
        ['secret-files'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.services>['secret-files']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.services>['secret-files']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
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
        .services(toValue(params))
        ['secret-files'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['secret-files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/events', toValue(params), keyArgs] as const
}

export function getServicesServiceIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicesServiceIdHeadersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/headers', toValue(params), keyArgs] as const
}

export function getServicesServiceIdHeadersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdHeadersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .headers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdHeadersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdHeadersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .headers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).headers.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).headers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['headers']>[0]>,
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
      const { data, error } = await client
        .services(toValue(params))
        .headers(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['headers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.services>['headers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.services>['headers']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/routes', toValue(params), keyArgs] as const
}

export function getServicesServiceIdRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdRoutesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdRoutesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdRoutesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .routes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).routes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).routes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['routes']>[0]>,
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
      const { data, error } = await client
        .services(toValue(params))
        .routes(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['routes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['routes']>[0]>,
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
      const { data, error } = await client
        .services(toValue(params))
        .routes(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['routes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.services>['routes']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/custom-domains', toValue(params), keyArgs] as const
}

export function getServicesServiceIdCustomDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdCustomDomainsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['custom-domains'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdCustomDomainsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdCustomDomainsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['custom-domains'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client
        .services(toValue(params))
        ['custom-domains'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
) {
  return [
    'services',
    '/services/{serviceId}/custom-domains/{customDomainNameOrID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['custom-domains'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['custom-domains'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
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
        .services(toValue(params))
        ['custom-domains'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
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
        .services(toValue(params))
        ['custom-domains'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['custom-domains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).resume.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).restart.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).scale.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).autoscaling.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client
        .services(toValue(params))
        .autoscaling.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).preview.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services/{serviceId}/jobs', toValue(params), keyArgs] as const
}

export function getServicesServiceIdJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdJobsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdJobsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>) {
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
      const { data, error } = await client.services(toValue(params)).jobs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['jobs']>[0]>,
) {
  return [
    'services',
    '/services/{serviceId}/jobs/{jobId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getServicesServiceIdJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['jobs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdJobsJobIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .jobs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['jobs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdJobsJobIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .jobs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['jobs']>[0]>,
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
      const { data, error } = await client
        .services(toValue(params))
        .jobs(toValue(params2))
        .cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.services>['jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
) {
  return ['services', '/services/{serviceId}/instances', toValue(params)] as const
}

export function getServicesServiceIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdInstancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicesServiceIdOutboundIpsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
) {
  return ['services', '/services/{serviceId}/outbound-ips', toValue(params)] as const
}

export function getServicesServiceIdOutboundIpsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: Parameters<ReturnType<typeof client.services>['outbound-ips']['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesServiceIdOutboundIpsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .services(toValue(params))
        ['outbound-ips'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesServiceIdOutboundIpsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getServicesServiceIdOutboundIpsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .services(toValue(params))
          ['outbound-ips'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cron-jobs']>[0]>) {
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
      const { data, error } = await client['cron-jobs'](toValue(params)).runs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['cron-jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cron-jobs']>[0]>) {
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
      const { data, error } = await client['cron-jobs'](toValue(params)).runs.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['cron-jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{eventId}', toValue(params)] as const
}

export function getEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLogsQueryKey(options: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions(options: Parameters<typeof client.logs.get>[0]) {
  return {
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.get({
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

export function getLogsSubscribeQueryKey(options: Parameters<typeof client.logs.subscribe.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/subscribe', keyArgs] as const
}

export function getLogsSubscribeQueryOptions(
  options: Parameters<typeof client.logs.subscribe.get>[0],
) {
  return {
    queryKey: getLogsSubscribeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.subscribe.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsSubscribe<
  TData = Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.subscribe.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsSubscribeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.subscribe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsSubscribeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.subscribe.get({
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

export function getLogsValuesQueryKey(options: Parameters<typeof client.logs.values.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/values', keyArgs] as const
}

export function getLogsValuesQueryOptions(options: Parameters<typeof client.logs.values.get>[0]) {
  return {
    queryKey: getLogsValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.values.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.values.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.values.get({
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

export function getLogsStreamsOwnerOwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>,
) {
  return ['logs', '/logs/streams/owner/{ownerId}', toValue(params)] as const
}

export function getLogsStreamsOwnerOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>,
  options?: Parameters<ReturnType<typeof client.logs.streams.owner>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsStreamsOwnerOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.streams
        .owner(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsStreamsOwnerOwnerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLogsStreamsOwnerOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.streams
          .owner(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>) {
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
      const { data, error } = await client.logs.streams.owner(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>) {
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
      const { data, error } = await client.logs.streams.owner(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.owner>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getLogsStreamsResourceQueryOptions(
  options?: Parameters<typeof client.logs.streams.resource.get>[0],
) {
  return {
    queryKey: getLogsStreamsResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.streams.resource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsStreamsResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.streams.resource.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsStreamsResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.streams.resource.get({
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

export function getLogsStreamsResourceResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>,
) {
  return ['logs', '/logs/streams/resource/{resourceId}', toValue(params)] as const
}

export function getLogsStreamsResourceResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>,
  options?: Parameters<ReturnType<typeof client.logs.streams.resource>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsStreamsResourceResourceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.streams
        .resource(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsStreamsResourceResourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLogsStreamsResourceResourceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.streams
          .resource(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>) {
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
      const { data, error } = await client.logs.streams.resource(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>) {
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
      const { data, error } = await client.logs.streams
        .resource(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.logs.streams.resource>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>,
) {
  return ['metrics-stream', '/metrics-stream/{ownerId}', toValue(params)] as const
}

export function getMetricsStreamOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetricsStreamOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['metrics-stream'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsStreamOwnerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMetricsStreamOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['metrics-stream'](toValue(params)).get({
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

export function getPutMetricsStreamOwnerIdMutationKey() {
  return ['metrics-stream', '/metrics-stream/{ownerId}', 'PUT'] as const
}

export function getPutMetricsStreamOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>) {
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
      const { data, error } = await client['metrics-stream'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>) {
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
      const { data, error } = await client['metrics-stream'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['metrics-stream']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMetricsCpuQueryOptions(options?: Parameters<typeof client.metrics.cpu.get>[0]) {
  return {
    queryKey: getMetricsCpuQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.cpu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsCpu<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cpu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsCpuQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.cpu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsCpuQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.cpu.get({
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

export function getMetricsCpuLimitQueryKey() {
  return ['metrics', '/metrics/cpu-limit'] as const
}

export function getMetricsCpuLimitQueryOptions(
  options?: Parameters<(typeof client.metrics)['cpu-limit']['get']>[0],
) {
  return {
    queryKey: getMetricsCpuLimitQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['cpu-limit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsCpuLimitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsCpuLimitQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['cpu-limit'].get({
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

export function getMetricsCpuTargetQueryKey() {
  return ['metrics', '/metrics/cpu-target'] as const
}

export function getMetricsCpuTargetQueryOptions(
  options?: Parameters<(typeof client.metrics)['cpu-target']['get']>[0],
) {
  return {
    queryKey: getMetricsCpuTargetQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['cpu-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsCpuTargetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsCpuTargetQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['cpu-target'].get({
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

export function getMetricsMemoryQueryKey() {
  return ['metrics', '/metrics/memory'] as const
}

export function getMetricsMemoryQueryOptions(
  options?: Parameters<typeof client.metrics.memory.get>[0],
) {
  return {
    queryKey: getMetricsMemoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.memory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetricsMemory<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.memory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsMemoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.memory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsMemoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.memory.get({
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

export function getMetricsMemoryLimitQueryKey() {
  return ['metrics', '/metrics/memory-limit'] as const
}

export function getMetricsMemoryLimitQueryOptions(
  options?: Parameters<(typeof client.metrics)['memory-limit']['get']>[0],
) {
  return {
    queryKey: getMetricsMemoryLimitQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['memory-limit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMemoryLimitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsMemoryLimitQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['memory-limit'].get({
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

export function getMetricsMemoryTargetQueryKey() {
  return ['metrics', '/metrics/memory-target'] as const
}

export function getMetricsMemoryTargetQueryOptions(
  options?: Parameters<(typeof client.metrics)['memory-target']['get']>[0],
) {
  return {
    queryKey: getMetricsMemoryTargetQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['memory-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsMemoryTargetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsMemoryTargetQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['memory-target'].get({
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

export function getMetricsHttpRequestsQueryKey() {
  return ['metrics', '/metrics/http-requests'] as const
}

export function getMetricsHttpRequestsQueryOptions(
  options?: Parameters<(typeof client.metrics)['http-requests']['get']>[0],
) {
  return {
    queryKey: getMetricsHttpRequestsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['http-requests'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsHttpRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsHttpRequestsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['http-requests'].get({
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

export function getMetricsHttpLatencyQueryKey() {
  return ['metrics', '/metrics/http-latency'] as const
}

export function getMetricsHttpLatencyQueryOptions(
  options?: Parameters<(typeof client.metrics)['http-latency']['get']>[0],
) {
  return {
    queryKey: getMetricsHttpLatencyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['http-latency'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsHttpLatencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-latency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsHttpLatencyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['http-latency'].get({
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

export function getMetricsBandwidthQueryKey() {
  return ['metrics', '/metrics/bandwidth'] as const
}

export function getMetricsBandwidthQueryOptions(
  options?: Parameters<typeof client.metrics.bandwidth.get>[0],
) {
  return {
    queryKey: getMetricsBandwidthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.bandwidth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsBandwidthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.bandwidth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsBandwidthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.bandwidth.get({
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

export function getMetricsBandwidthSourcesQueryKey() {
  return ['metrics', '/metrics/bandwidth-sources'] as const
}

export function getMetricsBandwidthSourcesQueryOptions(
  options?: Parameters<(typeof client.metrics)['bandwidth-sources']['get']>[0],
) {
  return {
    queryKey: getMetricsBandwidthSourcesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['bandwidth-sources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsBandwidthSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['bandwidth-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsBandwidthSourcesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['bandwidth-sources'].get({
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

export function getMetricsDiskUsageQueryKey() {
  return ['metrics', '/metrics/disk-usage'] as const
}

export function getMetricsDiskUsageQueryOptions(
  options?: Parameters<(typeof client.metrics)['disk-usage']['get']>[0],
) {
  return {
    queryKey: getMetricsDiskUsageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['disk-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsDiskUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsDiskUsageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['disk-usage'].get({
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

export function getMetricsDiskCapacityQueryKey() {
  return ['metrics', '/metrics/disk-capacity'] as const
}

export function getMetricsDiskCapacityQueryOptions(
  options?: Parameters<(typeof client.metrics)['disk-capacity']['get']>[0],
) {
  return {
    queryKey: getMetricsDiskCapacityQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['disk-capacity'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsDiskCapacityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsDiskCapacityQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['disk-capacity'].get({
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

export function getMetricsInstanceCountQueryKey() {
  return ['metrics', '/metrics/instance-count'] as const
}

export function getMetricsInstanceCountQueryOptions(
  options?: Parameters<(typeof client.metrics)['instance-count']['get']>[0],
) {
  return {
    queryKey: getMetricsInstanceCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['instance-count'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsInstanceCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['instance-count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsInstanceCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['instance-count'].get({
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

export function getMetricsActiveConnectionsQueryKey() {
  return ['metrics', '/metrics/active-connections'] as const
}

export function getMetricsActiveConnectionsQueryOptions(
  options?: Parameters<(typeof client.metrics)['active-connections']['get']>[0],
) {
  return {
    queryKey: getMetricsActiveConnectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['active-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsActiveConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['active-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsActiveConnectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['active-connections'].get({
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

export function getMetricsReplicationLagQueryKey() {
  return ['metrics', '/metrics/replication-lag'] as const
}

export function getMetricsReplicationLagQueryOptions(
  options?: Parameters<(typeof client.metrics)['replication-lag']['get']>[0],
) {
  return {
    queryKey: getMetricsReplicationLagQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['replication-lag'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsReplicationLagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['replication-lag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsReplicationLagQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['replication-lag'].get({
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

export function getMetricsFiltersApplicationQueryKey() {
  return ['metrics', '/metrics/filters/application'] as const
}

export function getMetricsFiltersApplicationQueryOptions(
  options?: Parameters<typeof client.metrics.filters.application.get>[0],
) {
  return {
    queryKey: getMetricsFiltersApplicationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.filters.application.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsFiltersApplicationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsFiltersApplicationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.filters.application.get({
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

export function getMetricsFiltersHttpQueryKey() {
  return ['metrics', '/metrics/filters/http'] as const
}

export function getMetricsFiltersHttpQueryOptions(
  options?: Parameters<typeof client.metrics.filters.http.get>[0],
) {
  return {
    queryKey: getMetricsFiltersHttpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.filters.http.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsFiltersHttpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.http.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsFiltersHttpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.filters.http.get({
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

export function getMetricsFiltersPathQueryKey() {
  return ['metrics', '/metrics/filters/path'] as const
}

export function getMetricsFiltersPathQueryOptions(
  options?: Parameters<typeof client.metrics.filters.path.get>[0],
) {
  return {
    queryKey: getMetricsFiltersPathQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.filters.path.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsFiltersPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.path.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsFiltersPathQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.filters.path.get({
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

export function getMetricsTaskRunsQueuedQueryKey() {
  return ['metrics', '/metrics/task-runs-queued'] as const
}

export function getMetricsTaskRunsQueuedQueryOptions(
  options?: Parameters<(typeof client.metrics)['task-runs-queued']['get']>[0],
) {
  return {
    queryKey: getMetricsTaskRunsQueuedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['task-runs-queued'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsTaskRunsQueuedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-queued']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsTaskRunsQueuedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['task-runs-queued'].get({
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

export function getMetricsTaskRunsCompletedQueryKey() {
  return ['metrics', '/metrics/task-runs-completed'] as const
}

export function getMetricsTaskRunsCompletedQueryOptions(
  options?: Parameters<(typeof client.metrics)['task-runs-completed']['get']>[0],
) {
  return {
    queryKey: getMetricsTaskRunsCompletedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics['task-runs-completed'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetricsTaskRunsCompletedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-completed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsTaskRunsCompletedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics['task-runs-completed'].get({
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

export function getKeyValueQueryKey(options?: Parameters<(typeof client)['key-value']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['key-value', '/key-value', keyArgs] as const
}

export function getKeyValueQueryOptions(
  options?: Parameters<(typeof client)['key-value']['get']>[0],
) {
  return {
    queryKey: getKeyValueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['key-value'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['key-value']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['key-value']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeyValueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['key-value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeyValueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['key-value'].get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['key-value']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['key-value']['post']>[0]
            options?: Parameters<(typeof client)['key-value']['post']>[1]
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

export function getKeyValueRedisIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
) {
  return ['key-value', '/key-value/{redisId}', toValue(params)] as const
}

export function getKeyValueRedisIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['key-value']>['get']>[0],
) {
  return {
    queryKey: computed(() => getKeyValueRedisIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['key-value'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeyValueRedisIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKeyValueRedisIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['key-value'](toValue(params)).get({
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

export function getDeleteKeyValueRedisIdMutationKey() {
  return ['key-value', '/key-value/{redisId}', 'DELETE'] as const
}

export function getDeleteKeyValueRedisIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>) {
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
      const { data, error } = await client['key-value'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>) {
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
      const { data, error } = await client['key-value'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
) {
  return ['key-value', '/key-value/{redisId}/connection-info', toValue(params)] as const
}

export function getKeyValueRedisIdConnectionInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['key-value']>['connection-info']['get']>[0],
) {
  return {
    queryKey: computed(() => getKeyValueRedisIdConnectionInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['key-value'](toValue(params))['connection-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeyValueRedisIdConnectionInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getKeyValueRedisIdConnectionInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['key-value'](toValue(params))['connection-info'].get({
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

export function getPostKeyValueRedisIdSuspendMutationKey() {
  return ['key-value', '/key-value/{redisId}/suspend', 'POST'] as const
}

export function getPostKeyValueRedisIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>) {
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
      const { data, error } = await client['key-value'](toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>) {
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
      const { data, error } = await client['key-value'](toValue(params)).resume.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['key-value']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getRedisQueryOptions(options?: Parameters<typeof client.redis.get>[0]) {
  return {
    queryKey: getRedisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.redis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRedis<
  TData = Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
          ReturnType<typeof getRedisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.redis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRedisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.redis.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.redis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.redis.post>[0]
            options?: Parameters<typeof client.redis.post>[1]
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

export function getRedisRedisIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
) {
  return ['redis', '/redis/{redisId}', toValue(params)] as const
}

export function getRedisRedisIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: Parameters<ReturnType<typeof client.redis>['get']>[0],
) {
  return {
    queryKey: computed(() => getRedisRedisIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .redis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRedisRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRedisRedisIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRedisRedisIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .redis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRedisRedisIdMutationKey() {
  return ['redis', '/redis/{redisId}', 'DELETE'] as const
}

export function getDeleteRedisRedisIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>) {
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
      const { data, error } = await client.redis(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRedisRedisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>) {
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
      const { data, error } = await client.redis(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRedisRedisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getRedisRedisIdConnectionInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
) {
  return ['redis', '/redis/{redisId}/connection-info', toValue(params)] as const
}

export function getRedisRedisIdConnectionInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: Parameters<ReturnType<typeof client.redis>['connection-info']['get']>[0],
) {
  return {
    queryKey: computed(() => getRedisRedisIdConnectionInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .redis(toValue(params))
        ['connection-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRedisRedisIdConnectionInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRedisRedisIdConnectionInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .redis(toValue(params))
          ['connection-info'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>) {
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
      const { data, error } = await client.redis(toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>) {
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
      const { data, error } = await client.redis(toValue(params)).resume.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.redis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPostgresQueryOptions(options?: Parameters<typeof client.postgres.get>[0]) {
  return {
    queryKey: getPostgresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.postgres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostgres<
  TData = Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
          ReturnType<typeof getPostgresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.postgres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostgresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.postgres.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.postgres.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.postgres.post>[0]
            options?: Parameters<typeof client.postgres.post>[1]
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

export function getPostgresPostgresIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}', toValue(params)] as const
}

export function getPostgresPostgresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePostgresPostgresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPostgresPostgresId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/connection-info', toValue(params)] as const
}

export function getPostgresPostgresIdConnectionInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['connection-info']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdConnectionInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        ['connection-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdConnectionInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdConnectionInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          ['connection-info'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostgresPostgresIdRecoveryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/recovery', toValue(params)] as const
}

export function getPostgresPostgresIdRecoveryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['recovery']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdRecoveryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .recovery.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdRecoveryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdRecoveryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .recovery.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).recovery.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).resume.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).restart.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).failover.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPostgresPostgresIdExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/export', toValue(params)] as const
}

export function getPostgresPostgresIdExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdExportQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdExportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdExportQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).export.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/credentials', toValue(params)] as const
}

export function getPostgresPostgresIdCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['credentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdCredentialsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdCredentialsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .credentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>) {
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
      const { data, error } = await client.postgres(toValue(params)).credentials.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.postgres>['credentials']>[0]>,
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
        .postgres(toValue(params))
        .credentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.postgres>['credentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/query/processes', toValue(params)] as const
}

export function getPostgresPostgresIdQueryProcessesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['query']['processes']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdQueryProcessesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .query.processes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdQueryProcessesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdQueryProcessesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .query.processes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostgresPostgresIdQueryTopQueriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/query/top-queries', toValue(params)] as const
}

export function getPostgresPostgresIdQueryTopQueriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['query']['top-queries']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdQueryTopQueriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .query['top-queries'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdQueryTopQueriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdQueryTopQueriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .query['top-queries'].get({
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

export function getPostgresPostgresIdQuerySizesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/query/sizes', toValue(params)] as const
}

export function getPostgresPostgresIdQuerySizesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['query']['sizes']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdQuerySizesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .query.sizes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdQuerySizesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdQuerySizesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .query.sizes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostgresPostgresIdQueryTableScansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
) {
  return ['postgres', '/postgres/{postgresId}/query/table-scans', toValue(params)] as const
}

export function getPostgresPostgresIdQueryTableScansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: Parameters<ReturnType<typeof client.postgres>['query']['table-scans']['get']>[0],
) {
  return {
    queryKey: computed(() => getPostgresPostgresIdQueryTableScansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .postgres(toValue(params))
        .query['table-scans'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.postgres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostgresPostgresIdQueryTableScansQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostgresPostgresIdQueryTableScansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .postgres(toValue(params))
          .query['table-scans'].get({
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

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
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

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}', toValue(params)] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEnvironmentsQueryOptions(
  options: Parameters<typeof client.environments.get>[0],
) {
  return {
    queryKey: getEnvironmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          ReturnType<typeof getEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.environments.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.environments.post>[0]
            options?: Parameters<typeof client.environments.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
) {
  return ['environments', '/environments/{environmentId}', toValue(params)] as const
}

export function getEnvironmentsEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnvironmentsEnvironmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .environments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentsEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEnvironmentsEnvironmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .environments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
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
      const { data, error } = await client.environments(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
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
      const { data, error } = await client.environments(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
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
      const { data, error } = await client
        .environments(toValue(params))
        .resources.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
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
      const { data, error } = await client
        .environments(toValue(params))
        .resources.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEnvGroupsQueryOptions(
  options?: Parameters<(typeof client)['env-groups']['get']>[0],
) {
  return {
    queryKey: getEnvGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['env-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['env-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['env-groups'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
) {
  return ['env-groups', '/env-groups/{envGroupId}', toValue(params)] as const
}

export function getEnvGroupsEnvGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['env-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnvGroupsEnvGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['env-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvGroupsEnvGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEnvGroupsEnvGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['env-groups'](toValue(params)).get({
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

export function getDeleteEnvGroupsEnvGroupIdMutationKey() {
  return ['env-groups', '/env-groups/{envGroupId}', 'DELETE'] as const
}

export function getDeleteEnvGroupsEnvGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>) {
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
      const { data, error } = await client['env-groups'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>) {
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
      const { data, error } = await client['env-groups'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0]>,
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
      const { data, error } = await client['env-groups'](toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0]>,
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
      const { data, error } = await client['env-groups'](toValue(params))
        .services(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
) {
  return [
    'env-groups',
    '/env-groups/{envGroupId}/env-vars/{envVarKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['env-groups'](toValue(params))
        ['env-vars'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['env-groups'](toValue(params))
          ['env-vars'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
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
      const { data, error } = await client['env-groups'](toValue(params))
        ['env-vars'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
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
      const { data, error } = await client['env-groups'](toValue(params))
        ['env-vars'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
) {
  return [
    'env-groups',
    '/env-groups/{envGroupId}/secret-files/{envVarKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['env-groups'](toValue(params))
        ['secret-files'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['env-groups'](toValue(params))
          ['secret-files'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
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
      const { data, error } = await client['env-groups'](toValue(params))
        ['secret-files'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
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
      const { data, error } = await client['env-groups'](toValue(params))
        ['secret-files'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['env-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMaintenanceQueryOptions(options?: Parameters<typeof client.maintenance.get>[0]) {
  return {
    queryKey: getMaintenanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.maintenance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMaintenance<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
          ReturnType<typeof getMaintenanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.maintenance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMaintenanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.maintenance.get({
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

export function getMaintenanceMaintenanceRunIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>,
) {
  return ['maintenance', '/maintenance/{maintenanceRunID}', toValue(params)] as const
}

export function getMaintenanceMaintenanceRunIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>,
  options?: Parameters<ReturnType<typeof client.maintenance>['get']>[0],
) {
  return {
    queryKey: computed(() => getMaintenanceMaintenanceRunIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .maintenance(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMaintenanceMaintenanceRunIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMaintenanceMaintenanceRunIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .maintenance(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>) {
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
      const { data, error } = await client.maintenance(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>) {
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
      const { data, error } = await client.maintenance(toValue(params)).trigger.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.maintenance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBuildSourcesQueryOptions(
  options?: Parameters<(typeof client)['build-sources']['get']>[0],
) {
  return {
    queryKey: getBuildSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['build-sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBuildSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
) {
  return ['build-sources', '/build-sources/{buildSourceId}', toValue(params)] as const
}

export function getBuildSourcesBuildSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBuildSourcesBuildSourceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBuildSourcesBuildSourceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params)).get({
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

export function getDeleteBuildSourcesBuildSourceIdMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}', 'DELETE'] as const
}

export function getDeleteBuildSourcesBuildSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>) {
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
      const { data, error } = await client['build-sources'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>) {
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
      const { data, error } = await client['build-sources'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/builds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBuildSourcesBuildSourceIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getBuildSourcesBuildSourceIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params)).builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdBuildsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBuildSourcesBuildSourceIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params)).builds.get({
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

export function getPostBuildSourcesBuildSourceIdBuildsMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/builds', 'POST'] as const
}

export function getPostBuildSourcesBuildSourceIdBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>) {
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
      const { data, error } = await client['build-sources'](toValue(params)).builds.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0]>,
) {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/builds/{buildId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBuildSourcesBuildSourceIdBuildsBuildIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params))
        .builds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params))
          .builds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBuildSourcesBuildSourceIdEnvVarsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/env-vars',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBuildSourcesBuildSourceIdEnvVarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0],
) {
  return {
    queryKey: computed(() => getBuildSourcesBuildSourceIdEnvVarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params))['env-vars'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBuildSourcesBuildSourceIdEnvVarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params))['env-vars'].get({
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

export function getPutBuildSourcesBuildSourceIdEnvVarsMutationKey() {
  return ['build-sources', '/build-sources/{buildSourceId}/env-vars', 'PUT'] as const
}

export function getPutBuildSourcesBuildSourceIdEnvVarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>) {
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
      const { data, error } = await client['build-sources'](toValue(params))['env-vars'].put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
) {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params))
        ['env-vars'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params))
          ['env-vars'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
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
      const { data, error } = await client['build-sources'](toValue(params))
        ['env-vars'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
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
      const { data, error } = await client['build-sources'](toValue(params))
        ['env-vars'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/secret-files',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBuildSourcesBuildSourceIdSecretFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0],
) {
  return {
    queryKey: computed(() => getBuildSourcesBuildSourceIdSecretFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params))['secret-files'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBuildSourcesBuildSourceIdSecretFilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params))['secret-files'].get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>) {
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
      const { data, error } = await client['build-sources'](toValue(params))['secret-files'].put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
) {
  return [
    'build-sources',
    '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['build-sources'](toValue(params))
        ['secret-files'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['build-sources'](toValue(params))
          ['secret-files'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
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
      const { data, error } = await client['build-sources'](toValue(params))
        ['secret-files'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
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
      const { data, error } = await client['build-sources'](toValue(params))
        ['secret-files'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0]
  >,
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
      const { data, error } = await client['build-sources'](toValue(params))
        ['env-groups'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0]
  >,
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
      const { data, error } = await client['build-sources'](toValue(params))
        ['env-groups'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['build-sources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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

export function getWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{webhookId}', toValue(params)] as const
}

export function getWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhookId}/events', toValue(params), keyArgs] as const
}

export function getWebhooksWebhookIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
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

export function getWorkflowsWorkflowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
) {
  return ['workflows', '/workflows/{workflowId}', toValue(params)] as const
}

export function getWorkflowsWorkflowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowsWorkflowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowsWorkflowId<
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
          ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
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
      queryKey: computed(() => getWorkflowsWorkflowIdQueryKey(params)),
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

export function getDeleteWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}', 'DELETE'] as const
}

export function getDeleteWorkflowsWorkflowIdMutationOptions<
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
    mutationKey: getDeleteWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(toValue(params)).delete(body, options)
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
>(params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>) {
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
      const { data, error } = await client.workflows(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getWorkflowversionsQueryOptions(
  options?: Parameters<typeof client.workflowversions.get>[0],
) {
  return {
    queryKey: getWorkflowversionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.workflowversions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowversions<
  TData = Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
          ReturnType<typeof getWorkflowversionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflowversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWorkflowversionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.workflowversions.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.workflowversions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.workflowversions.post>[0]
            options?: Parameters<typeof client.workflowversions.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.workflowversions>[0]>,
) {
  return ['workflowversions', '/workflowversions/{workflowVersionId}', toValue(params)] as const
}

export function getWorkflowversionsWorkflowVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflowversions>[0]>,
  options?: Parameters<ReturnType<typeof client.workflowversions>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowversionsWorkflowVersionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflowversions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workflowversions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowversionsWorkflowVersionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWorkflowversionsWorkflowVersionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workflowversions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions(options?: Parameters<typeof client.tasks.get>[0]) {
  return {
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.get({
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

export function getTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskId}', toValue(params)] as const
}

export function getTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTaskRunsQueryKey(options?: Parameters<(typeof client)['task-runs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task-runs', '/task-runs', keyArgs] as const
}

export function getTaskRunsQueryOptions(
  options?: Parameters<(typeof client)['task-runs']['get']>[0],
) {
  return {
    queryKey: getTaskRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['task-runs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['task-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaskRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['task-runs'].get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['task-runs']['post']>[0]
            options?: Parameters<(typeof client)['task-runs']['post']>[1]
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

export function getTaskRunsEventsQueryOptions(
  options: Parameters<(typeof client)['task-runs']['events']['get']>[0],
) {
  return {
    queryKey: getTaskRunsEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['task-runs'].events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskRunsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['task-runs']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaskRunsEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['task-runs'].events.get({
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

export function getTaskRunsTaskRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['task-runs']>[0]>,
) {
  return ['task-runs', '/task-runs/{taskRunId}', toValue(params)] as const
}

export function getTaskRunsTaskRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['task-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['task-runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaskRunsTaskRunIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['task-runs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['task-runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskRunsTaskRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['task-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaskRunsTaskRunIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['task-runs'](toValue(params)).get({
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

export function getDeleteTaskRunsTaskRunIdMutationKey() {
  return ['task-runs', '/task-runs/{taskRunId}', 'DELETE'] as const
}

export function getDeleteTaskRunsTaskRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['task-runs']>[0]>) {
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
      const { data, error } = await client['task-runs'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['task-runs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getFlowsQueryOptions(options?: Parameters<typeof client.flows.get>[0]) {
  return {
    queryKey: getFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFlows<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
          ReturnType<typeof getFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.flows.get({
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

export function getFlowsFlowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.flows>[0]>,
) {
  return ['flows', '/flows/{flowId}', toValue(params)] as const
}

export function getFlowsFlowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.flows>[0]>,
  options?: Parameters<ReturnType<typeof client.flows>['get']>[0],
) {
  return {
    queryKey: computed(() => getFlowsFlowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .flows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFlowsFlowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.flows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFlowsFlowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFlowsFlowIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .flows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFlowRunsQueryKey(options?: Parameters<(typeof client)['flow-runs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flow-runs', '/flow-runs', keyArgs] as const
}

export function getFlowRunsQueryOptions(
  options?: Parameters<(typeof client)['flow-runs']['get']>[0],
) {
  return {
    queryKey: getFlowRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['flow-runs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFlowRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['flow-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFlowRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['flow-runs'].get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['flow-runs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['flow-runs']['post']>[0]
            options?: Parameters<(typeof client)['flow-runs']['post']>[1]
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

export function getFlowRunsFlowRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
) {
  return ['flow-runs', '/flow-runs/{flowRunId}', toValue(params)] as const
}

export function getFlowRunsFlowRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['flow-runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFlowRunsFlowRunIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['flow-runs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFlowRunsFlowRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFlowRunsFlowRunIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['flow-runs'](toValue(params)).get({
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

export function getDeleteFlowRunsFlowRunIdMutationKey() {
  return ['flow-runs', '/flow-runs/{flowRunId}', 'DELETE'] as const
}

export function getDeleteFlowRunsFlowRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>) {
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
      const { data, error } = await client['flow-runs'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['signals']>[0]>,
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
      const { data, error } = await client['flow-runs'](toValue(params))
        .signals(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['signals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flow-runs', '/flow-runs/{flowRunId}/steps', toValue(params), keyArgs] as const
}

export function getFlowRunsFlowRunIdStepsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0],
) {
  return {
    queryKey: computed(() => getFlowRunsFlowRunIdStepsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['flow-runs'](toValue(params)).steps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFlowRunsFlowRunIdStepsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFlowRunsFlowRunIdStepsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['flow-runs'](toValue(params)).steps.get({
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

export function getFlowRunsFlowRunIdStepsStepSeqQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'flow-runs',
    '/flow-runs/{flowRunId}/steps/{stepSeq}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFlowRunsFlowRunIdStepsStepSeqQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFlowRunsFlowRunIdStepsStepSeqQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['flow-runs'](toValue(params))
        .steps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFlowRunsFlowRunIdStepsStepSeqQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['flow-runs'](toValue(params))
          .steps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0]
  >,
) {
  return [
    'flow-runs',
    '/flow-runs/{flowRunId}/steps/{stepSeq}/attempts/{attempt}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['flow-runs'](toValue(params))
        .steps(toValue(params2))
        .attempts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['flow-runs']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['flow-runs'](toValue(params))
          .steps(toValue(params2))
          .attempts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxesQueryKey(options: Parameters<typeof client.sandboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes', keyArgs] as const
}

export function getSandboxesQueryOptions(options: Parameters<typeof client.sandboxes.get>[0]) {
  return {
    queryKey: getSandboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandboxes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getSandboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sandboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandboxes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sandboxes.post>[0]
            options?: Parameters<typeof client.sandboxes.post>[1]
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

export function getSandboxGroupsQueryOptions(
  options: Parameters<(typeof client)['sandbox-groups']['get']>[0],
) {
  return {
    queryKey: getSandboxGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['sandbox-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxId}', toValue(params), keyArgs] as const
}

export function getSandboxesSandboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxesSandboxIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxesSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesSandboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxesSandboxIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxesSandboxIdExecsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxId}/execs', toValue(params), keyArgs] as const
}

export function getSandboxesSandboxIdExecsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxesSandboxIdExecsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandboxes(toValue(params))
        .execs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesSandboxIdExecsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSandboxesSandboxIdExecsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandboxes(toValue(params))
          .execs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxesSandboxIdExecsExecIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['execs']>[0]>,
) {
  return [
    'sandboxes',
    '/sandboxes/{sandboxId}/execs/{execId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSandboxesSandboxIdExecsExecIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['execs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxesSandboxIdExecsExecIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandboxes(toValue(params))
        .execs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['execs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesSandboxIdExecsExecIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSandboxesSandboxIdExecsExecIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandboxes(toValue(params))
          .execs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).terminate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).snapshots.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
) {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}', toValue(params)] as const
}

export function getSandboxGroupsSandboxGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxGroupsSandboxGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSandboxGroupsSandboxGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params)).get({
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

export function getPatchSandboxGroupsSandboxGroupIdMutationKey() {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}', 'PATCH'] as const
}

export function getPatchSandboxGroupsSandboxGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>) {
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
      const { data, error } = await client['sandbox-groups'](toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials',
    toValue(params),
  ] as const
}

export function getSandboxGroupsSandboxGroupIdCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxGroupsSandboxGroupIdCredentialsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params)).credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSandboxGroupsSandboxGroupIdCredentialsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params)).credentials.get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>) {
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
      const { data, error } = await client['sandbox-groups'](toValue(params)).credentials.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .credentials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params))
          .credentials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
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
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .credentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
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
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .credentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/versions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .credentials(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params))
          .credentials(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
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
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .credentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/builds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxGroupsSandboxGroupIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params)).builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSandboxGroupsSandboxGroupIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params)).builds.get({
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

export function getPostSandboxGroupsSandboxGroupIdBuildsMutationKey() {
  return ['sandbox-groups', '/sandbox-groups/{sandboxGroupId}/builds', 'POST'] as const
}

export function getPostSandboxGroupsSandboxGroupIdBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>) {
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
      const { data, error } = await client['sandbox-groups'](toValue(params)).builds.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0]>,
) {
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/builds/{buildId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .builds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params))
          .builds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0]>,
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
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .builds(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/snapshots',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxGroupsSandboxGroupIdSnapshotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params)).snapshots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxGroupsSandboxGroupIdSnapshotsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params)).snapshots.get({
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

export function getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox-groups',
    '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .snapshots(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sandbox-groups'](toValue(params))
          .snapshots(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0]
  >,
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
      const { data, error } = await client['sandbox-groups'](toValue(params))
        .snapshots(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sandbox-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['runs']>[0]>,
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
      const { data, error } = await client
        .sandboxes(toValue(params))
        .runs(toValue(params2))
        .token.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['runs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['files']>[0]>,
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
        .sandboxes(toValue(params))
        .files(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandboxes>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
