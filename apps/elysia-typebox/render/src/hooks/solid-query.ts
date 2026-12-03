import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createBlueprints<
  TData = Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.blueprints.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBlueprintsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blueprints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlueprintsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBlueprintsValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.blueprints.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBlueprintsValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOwnersOwnerIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.owners>[0],
  params2: () => Parameters<ReturnType<typeof client.owners>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOwnersOwnerIdMembersUserIdMutationOptions<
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

export function createPatchOwnersOwnerIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owners>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.owners>[0],
  params2: () => Parameters<ReturnType<typeof client.owners>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchOwnersOwnerIdMembersUserIdMutationOptions<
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

export function createBlueprintsBlueprintId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.blueprints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blueprints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlueprintsBlueprintIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blueprints>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlueprintsBlueprintIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteBlueprintsBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.blueprints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBlueprintsBlueprintIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchBlueprintsBlueprintId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.blueprints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBlueprintsBlueprintIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBlueprintsBlueprintIdSyncs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blueprints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blueprints>['syncs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlueprintsBlueprintIdSyncsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blueprints>['syncs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlueprintsBlueprintIdSyncsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDedicatedIps<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dedicated-ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDedicatedIpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dedicated-ips']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDedicatedIpsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDedicatedIps<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dedicated-ips']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDedicatedIpsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDedicatedIpsDedicatedIpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['dedicated-ips']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDedicatedIpsDedicatedIpIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['dedicated-ips']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDedicatedIpsDedicatedIpIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteDedicatedIpsDedicatedIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dedicated-ips']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDedicatedIpsDedicatedIpIdMutationOptions<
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

export function createPatchDedicatedIpsDedicatedIpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dedicated-ips']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['dedicated-ips']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDedicatedIpsDedicatedIpIdMutationOptions<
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

export function createDisks<
  TData = Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.disks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.disks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDisksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.disks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDisksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDisks<
  TError = Exclude<Awaited<ReturnType<typeof client.disks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.disks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.disks.post>[0]
            options?: Parameters<typeof client.disks.post>[1]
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
    const mutationDefaults = getPostDisksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDisksDiskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.disks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDisksDiskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDisksDiskIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteDisksDiskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.disks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDisksDiskIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchDisksDiskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.disks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.disks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDisksDiskIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDisksDiskIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.disks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDisksDiskIdSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.disks>['snapshots']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDisksDiskIdSnapshotsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostDisksDiskIdSnapshotsRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.disks>['snapshots']['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.disks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDisksDiskIdSnapshotsRestoreMutationOptions<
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

export function createOwners<
  TData = Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.owners.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.owners.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOwnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.owners.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOwnersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOwnersOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.owners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOwnersOwnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOwnersOwnerIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createOwnersOwnerIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.owners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOwnersOwnerIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOwnersOwnerIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOwnersOwnerIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.owners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owners>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOwnersOwnerIdAuditLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owners>['audit-logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOwnersOwnerIdAuditLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOrganizationsOrgIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.organizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsOrgIdAuditLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['audit-logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrganizationsOrgIdAuditLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNotificationSettingsOwnersOwnerId<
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
  params: () => Parameters<(typeof client)['notification-settings']['owners']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationSettingsOwnersOwnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['notification-settings']['owners']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationSettingsOwnersOwnerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchNotificationSettingsOwnersOwnerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['notification-settings']['owners']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['notification-settings']['owners']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNotificationSettingsOwnersOwnerIdMutationOptions<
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

export function createNotificationSettingsOverrides<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notification-settings']['overrides']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationSettingsOverridesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['notification-settings']['overrides']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationSettingsOverridesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNotificationSettingsOverridesServicesServiceId<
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
  params: () => Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['notification-settings']['overrides']['services']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationSettingsOverridesServicesServiceIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPatchNotificationSettingsOverridesServicesServiceId<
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
  params: () => Parameters<(typeof client)['notification-settings']['overrides']['services']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNotificationSettingsOverridesServicesServiceIdMutationOptions<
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

export function createRegistrycredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.registrycredentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.registrycredentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrycredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrycredentials.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegistrycredentialsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostRegistrycredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.registrycredentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegistrycredentialsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRegistrycredentialsRegistryCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.registrycredentials>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrycredentialsRegistryCredentialIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registrycredentials>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRegistrycredentialsRegistryCredentialIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteRegistrycredentialsRegistryCredentialId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registrycredentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRegistrycredentialsRegistryCredentialIdMutationOptions<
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

export function createPatchRegistrycredentialsRegistryCredentialId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registrycredentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registrycredentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRegistrycredentialsRegistryCredentialIdMutationOptions<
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

export function createServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostServices<
  TError = Exclude<Awaited<ReturnType<typeof client.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.services.post>[0]
            options?: Parameters<typeof client.services.post>[1]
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
    const mutationDefaults = getPostServicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesServiceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteServicesServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchServicesServiceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchServicesServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostServicesServiceIdCachePurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['cache']['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdCachePurgeMutationOptions<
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

export function createServicesServiceIdDeploys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdDeploysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['deploys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdDeploysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostServicesServiceIdDeploys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['deploys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdDeploysMutationOptions<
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

export function createServicesServiceIdDeploysDeployId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['deploys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdDeploysDeployIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['deploys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdDeploysDeployIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostServicesServiceIdDeploysDeployIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['deploys']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['deploys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdDeploysDeployIdCancelMutationOptions<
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

export function createPostServicesServiceIdRollback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['rollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdRollbackMutationOptions<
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

export function createServicesServiceIdEnvVars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdEnvVarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['env-vars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdEnvVarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutServicesServiceIdEnvVars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdEnvVarsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createServicesServiceIdEnvVarsEnvVarKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdEnvVarsEnvVarKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['env-vars']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutServicesServiceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdEnvVarsEnvVarKeyMutationOptions<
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

export function createDeleteServicesServiceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['env-vars']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteServicesServiceIdEnvVarsEnvVarKeyMutationOptions<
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

export function createServicesServiceIdSecretFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdSecretFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['secret-files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdSecretFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutServicesServiceIdSecretFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['secret-files']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdSecretFilesMutationOptions<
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

export function createServicesServiceIdSecretFilesEnvVarKey<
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
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdSecretFilesEnvVarKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['secret-files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutServicesServiceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdSecretFilesEnvVarKeyMutationOptions<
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

export function createDeleteServicesServiceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['secret-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteServicesServiceIdSecretFilesEnvVarKeyMutationOptions<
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

export function createServicesServiceIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createServicesServiceIdHeaders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['headers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdHeadersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['headers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdHeadersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutServicesServiceIdHeaders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdHeadersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostServicesServiceIdHeaders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['headers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdHeadersMutationOptions<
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

export function createDeleteServicesServiceIdHeadersHeaderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['headers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['headers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteServicesServiceIdHeadersHeaderIdMutationOptions<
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

export function createServicesServiceIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['routes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdRoutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['routes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdRoutesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutServicesServiceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdRoutesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostServicesServiceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdRoutesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteServicesServiceIdRoutesRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['routes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteServicesServiceIdRoutesRouteIdMutationOptions<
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

export function createPatchServicesServiceIdRoutesRouteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['routes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['routes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchServicesServiceIdRoutesRouteIdMutationOptions<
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

export function createServicesServiceIdCustomDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdCustomDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['custom-domains']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdCustomDomainsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostServicesServiceIdCustomDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['custom-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdCustomDomainsMutationOptions<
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

export function createServicesServiceIdCustomDomainsCustomDomainNameOrID<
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
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['custom-domains']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdCustomDomainsCustomDomainNameOrIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteServicesServiceIdCustomDomainsCustomDomainNameOrID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteServicesServiceIdCustomDomainsCustomDomainNameOrIDMutationOptions<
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

export function createPostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['custom-domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['custom-domains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyMutationOptions<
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

export function createPostServicesServiceIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdSuspendMutationOptions<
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

export function createPostServicesServiceIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdResumeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostServicesServiceIdRestart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdRestartMutationOptions<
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

export function createPostServicesServiceIdScale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdScaleMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutServicesServiceIdAutoscaling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesServiceIdAutoscalingMutationOptions<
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

export function createDeleteServicesServiceIdAutoscaling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['autoscaling']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteServicesServiceIdAutoscalingMutationOptions<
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

export function createPostServicesServiceIdPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdPreviewMutationOptions<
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

export function createServicesServiceIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdJobsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostServicesServiceIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdJobsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createServicesServiceIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdJobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.services>['jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdJobsJobIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostServicesServiceIdJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.services>['jobs']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  params2: () => Parameters<ReturnType<typeof client.services>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesServiceIdJobsJobIdCancelMutationOptions<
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

export function createServicesServiceIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createServicesServiceIdOutboundIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services>['outbound-ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesServiceIdOutboundIpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['outbound-ips']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServicesServiceIdOutboundIpsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostCronJobsCronJobIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cron-jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCronJobsCronJobIdRunsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCronJobsCronJobIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cron-jobs']>['runs']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['cron-jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCronJobsCronJobIdRunsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsEventIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLogsSubscribe<
  TData = Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.subscribe.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logs.subscribe.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogsSubscribeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.subscribe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLogsSubscribeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLogsValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.values.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logs.values.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogsValuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logs.values.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLogsValuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLogsStreamsOwnerOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.logs.streams.owner>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsStreamsOwnerOwnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.streams.owner>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLogsStreamsOwnerOwnerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutLogsStreamsOwnerOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs.streams.owner>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLogsStreamsOwnerOwnerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteLogsStreamsOwnerOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.owner>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs.streams.owner>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLogsStreamsOwnerOwnerIdMutationOptions<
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

export function createLogsStreamsResource<
  TData = Extract<
    Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.streams.resource.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.logs.streams.resource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsStreamsResourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.streams.resource.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsStreamsResourceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLogsStreamsResourceResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.logs.streams.resource>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsStreamsResourceResourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs.streams.resource>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLogsStreamsResourceResourceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutLogsStreamsResourceResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs.streams.resource>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLogsStreamsResourceResourceIdMutationOptions<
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

export function createDeleteLogsStreamsResourceResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.streams.resource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.logs.streams.resource>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLogsStreamsResourceResourceIdMutationOptions<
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

export function createMetricsStreamOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['metrics-stream']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsStreamOwnerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metrics-stream']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetricsStreamOwnerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutMetricsStreamOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['metrics-stream']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMetricsStreamOwnerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteMetricsStreamOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metrics-stream']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['metrics-stream']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMetricsStreamOwnerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMetricsCpu<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cpu.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.cpu.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsCpuQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.cpu.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsCpuQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsCpuLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['cpu-limit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsCpuLimitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-limit']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsCpuLimitQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsCpuTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['cpu-target']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsCpuTargetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['cpu-target']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsCpuTargetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsMemory<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.memory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.memory.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsMemoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.memory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsMemoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsMemoryLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['memory-limit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsMemoryLimitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-limit']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsMemoryLimitQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsMemoryTarget<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['memory-target']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsMemoryTargetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['memory-target']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsMemoryTargetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsHttpRequests<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['http-requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsHttpRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsHttpRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsHttpLatency<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['http-latency']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsHttpLatencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['http-latency']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsHttpLatencyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsBandwidth<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.bandwidth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.bandwidth.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsBandwidthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.bandwidth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsBandwidthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsBandwidthSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['bandwidth-sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsBandwidthSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['bandwidth-sources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsBandwidthSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsDiskUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['disk-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsDiskUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-usage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsDiskUsageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsDiskCapacity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['disk-capacity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsDiskCapacityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['disk-capacity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsDiskCapacityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsInstanceCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['instance-count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsInstanceCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['instance-count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsInstanceCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsActiveConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['active-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsActiveConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['active-connections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsActiveConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsReplicationLag<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['replication-lag']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsReplicationLagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['replication-lag']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsReplicationLagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsFiltersApplication<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.metrics.filters.application.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.application.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsFiltersApplicationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.application.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsFiltersApplicationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsFiltersHttp<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.http.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.http.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsFiltersHttpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.http.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsFiltersHttpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsFiltersPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.filters.path.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metrics.filters.path.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsFiltersPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.filters.path.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsFiltersPathQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsTaskRunsQueued<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['task-runs-queued']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsTaskRunsQueuedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-queued']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsTaskRunsQueuedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetricsTaskRunsCompleted<
  TData = Extract<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.metrics)['task-runs-completed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsTaskRunsCompletedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.metrics)['task-runs-completed']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsTaskRunsCompletedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createKeyValue<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['key-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['key-value']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeyValueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['key-value']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeyValueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostKeyValue<
  TError = Exclude<Awaited<ReturnType<(typeof client)['key-value']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeyValueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeyValueRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['key-value']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeyValueRedisIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeyValueRedisIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteKeyValueRedisId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['key-value']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteKeyValueRedisIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchKeyValueRedisId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['key-value']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchKeyValueRedisIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createKeyValueRedisIdConnectionInfo<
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
  params: () => Parameters<(typeof client)['key-value']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['connection-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeyValueRedisIdConnectionInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['key-value']>['connection-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKeyValueRedisIdConnectionInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostKeyValueRedisIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['key-value']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeyValueRedisIdSuspendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostKeyValueRedisIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['key-value']>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['key-value']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeyValueRedisIdResumeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRedis<
  TData = Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.redis.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.redis.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRedisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.redis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRedisQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostRedis<
  TError = Exclude<Awaited<ReturnType<typeof client.redis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.redis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.redis.post>[0]
            options?: Parameters<typeof client.redis.post>[1]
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
    const mutationDefaults = getPostRedisMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRedisRedisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.redis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.redis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRedisRedisIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRedisRedisIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteRedisRedisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.redis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRedisRedisIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchRedisRedisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.redis>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.redis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRedisRedisIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRedisRedisIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.redis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.redis>['connection-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRedisRedisIdConnectionInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.redis>['connection-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRedisRedisIdConnectionInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostRedisRedisIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.redis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRedisRedisIdSuspendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRedisRedisIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.redis>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.redis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRedisRedisIdResumeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostgres<
  TData = Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.postgres.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.postgres.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPostgresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPostgres<
  TError = Exclude<Awaited<ReturnType<typeof client.postgres.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.postgres.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.postgres.post>[0]
            options?: Parameters<typeof client.postgres.post>[1]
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
    const mutationDefaults = getPostPostgresMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostgresPostgresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeletePostgresPostgresId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePostgresPostgresIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchPostgresPostgresId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.postgres>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPostgresPostgresIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostgresPostgresIdConnectionInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['connection-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdConnectionInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['connection-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdConnectionInfoQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostgresPostgresIdRecovery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdRecoveryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['recovery']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdRecoveryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPostgresPostgresIdRecovery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['recovery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdRecoveryMutationOptions<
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

export function createPostPostgresPostgresIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdSuspendMutationOptions<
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

export function createPostPostgresPostgresIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdResumeMutationOptions<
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

export function createPostPostgresPostgresIdRestart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdRestartMutationOptions<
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

export function createPostPostgresPostgresIdFailover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['failover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdFailoverMutationOptions<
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

export function createPostgresPostgresIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['export']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdExportQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPostgresPostgresIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdExportMutationOptions<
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

export function createPostgresPostgresIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['credentials']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdCredentialsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPostgresPostgresIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPostgresPostgresIdCredentialsMutationOptions<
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

export function createDeletePostgresPostgresIdCredentialsUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.postgres>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.postgres>[0],
  params2: () => Parameters<ReturnType<typeof client.postgres>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePostgresPostgresIdCredentialsUsernameMutationOptions<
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

export function createPostgresPostgresIdQueryProcesses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['processes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdQueryProcessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['processes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdQueryProcessesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostgresPostgresIdQueryTopQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['top-queries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdQueryTopQueriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['top-queries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdQueryTopQueriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostgresPostgresIdQuerySizes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['sizes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdQuerySizesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['sizes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdQuerySizesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostgresPostgresIdQueryTableScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.postgres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.postgres>['query']['table-scans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPostgresPostgresIdQueryTableScansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.postgres>['query']['table-scans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPostgresPostgresIdQueryTableScansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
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
    const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.environments.post>[0]
            options?: Parameters<typeof client.environments.post>[1]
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
    const mutationDefaults = getPostEnvironmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentsEnvironmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvironmentsEnvironmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvironmentsEnvironmentIdMutationOptions<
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

export function createPatchEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEnvironmentsEnvironmentIdMutationOptions<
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

export function createPostEnvironmentsEnvironmentIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvironmentsEnvironmentIdResourcesMutationOptions<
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

export function createDeleteEnvironmentsEnvironmentIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['resources']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvironmentsEnvironmentIdResourcesMutationOptions<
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

export function createEnvGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['env-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['env-groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostEnvGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['env-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createEnvGroupsEnvGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvGroupsEnvGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['env-groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvGroupsEnvGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvGroupsEnvGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['env-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEnvGroupsEnvGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostEnvGroupsEnvGroupIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvGroupsEnvGroupIdServicesServiceIdMutationOptions<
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

export function createDeleteEnvGroupsEnvGroupIdServicesServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['services']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvGroupsEnvGroupIdServicesServiceIdMutationOptions<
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

export function createEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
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
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationOptions<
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

export function createDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['env-vars']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyMutationOptions<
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

export function createEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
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
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationOptions<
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

export function createDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['env-groups']>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['env-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['env-groups']>['secret-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyMutationOptions<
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

export function createMaintenance<
  TData = Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maintenance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.maintenance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMaintenanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.maintenance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMaintenanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMaintenanceMaintenanceRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.maintenance>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maintenance>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMaintenanceMaintenanceRunIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maintenance>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMaintenanceMaintenanceRunIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchMaintenanceMaintenanceRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.maintenance>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMaintenanceMaintenanceRunIDMutationOptions<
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

export function createPostMaintenanceMaintenanceRunIDTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maintenance>['trigger']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.maintenance>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMaintenanceMaintenanceRunIDTriggerMutationOptions<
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

export function createBuildSources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['build-sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuildSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['build-sources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBuildSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBuildSources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['build-sources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBuildSourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBuildSourcesBuildSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuildSourcesBuildSourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteBuildSourcesBuildSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBuildSourcesBuildSourceIdMutationOptions<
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

export function createPatchBuildSourcesBuildSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBuildSourcesBuildSourceIdMutationOptions<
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

export function createBuildSourcesBuildSourceIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuildSourcesBuildSourceIdBuildsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['builds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdBuildsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostBuildSourcesBuildSourceIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBuildSourcesBuildSourceIdBuildsMutationOptions<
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

export function createBuildSourcesBuildSourceIdBuildsBuildId<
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
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['builds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuildSourcesBuildSourceIdBuildsBuildIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['builds']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdBuildsBuildIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createBuildSourcesBuildSourceIdEnvVars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdEnvVarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutBuildSourcesBuildSourceIdEnvVars<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBuildSourcesBuildSourceIdEnvVarsMutationOptions<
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

export function createBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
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
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationOptions<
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

export function createDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-vars']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['env-vars']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyMutationOptions<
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

export function createBuildSourcesBuildSourceIdSecretFiles<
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
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBuildSourcesBuildSourceIdSecretFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdSecretFilesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutBuildSourcesBuildSourceIdSecretFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBuildSourcesBuildSourceIdSecretFilesMutationOptions<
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

export function createBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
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
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationOptions<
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

export function createDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['secret-files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['secret-files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyMutationOptions<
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

export function createPostBuildSourcesBuildSourceIdEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationOptions<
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

export function createDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['build-sources']>['env-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['build-sources']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['build-sources']>['env-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdMutationOptions<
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

export function createWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
    const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWebhooksWebhookIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksWebhookIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebhooksWebhookIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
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

export function createWorkflowsWorkflowId<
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
          ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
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
    return {
      ...getWorkflowsWorkflowIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteWorkflowsWorkflowId<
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
    const mutationDefaults = getDeleteWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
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
    const mutationDefaults = getPatchWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWorkflowversions<
  TData = Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.workflowversions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowversionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflowversions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkflowversionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWorkflowversions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflowversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkflowversionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createWorkflowversionsWorkflowVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workflowversions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflowversions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkflowversionsWorkflowVersionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflowversions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkflowversionsWorkflowVersionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTasksTaskIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTaskRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTaskRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['task-runs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTaskRunsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostTaskRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['task-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTaskRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTaskRunsEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['task-runs']['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTaskRunsEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['task-runs']['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTaskRunsEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTaskRunsTaskRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['task-runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTaskRunsTaskRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['task-runs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTaskRunsTaskRunIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteTaskRunsTaskRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['task-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['task-runs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTaskRunsTaskRunIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFlows<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFlowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFlowsFlowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.flows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFlowsFlowIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.flows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFlowsFlowIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createFlowRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['flow-runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFlowRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['flow-runs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFlowRunsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFlowRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['flow-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFlowRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFlowRunsFlowRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['flow-runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFlowRunsFlowRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFlowRunsFlowRunIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteFlowRunsFlowRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['flow-runs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFlowRunsFlowRunIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFlowRunsFlowRunIdSignalsChannelName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['signals']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['flow-runs']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['flow-runs']>['signals']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFlowRunsFlowRunIdSignalsChannelNameMutationOptions<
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

export function createFlowRunsFlowRunIdSteps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['flow-runs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFlowRunsFlowRunIdStepsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['flow-runs']>['steps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFlowRunsFlowRunIdStepsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFlowRunsFlowRunIdStepsStepSeq<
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
  params: () => Parameters<(typeof client)['flow-runs']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFlowRunsFlowRunIdStepsStepSeqQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFlowRunsFlowRunIdStepsStepSeqQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt<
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
  params: () => Parameters<(typeof client)['flow-runs']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['flow-runs']>['steps']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['flow-runs']>['steps']>['attempts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sandboxes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSandboxesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSandboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sandboxes.post>[0]
            options?: Parameters<typeof client.sandboxes.post>[1]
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
    const mutationDefaults = getPostSandboxesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSandboxGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sandbox-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['sandbox-groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSandboxGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSandboxGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sandbox-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSandboxesSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesSandboxIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxesSandboxIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSandboxesSandboxIdExecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['execs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesSandboxIdExecsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['execs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxesSandboxIdExecsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSandboxesSandboxIdExecsExecId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  params2: () => Parameters<ReturnType<typeof client.sandboxes>['execs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesSandboxIdExecsExecIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sandboxes>['execs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxesSandboxIdExecsExecIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostSandboxesSandboxIdTerminate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['terminate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxesSandboxIdTerminateMutationOptions<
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

export function createPostSandboxesSandboxIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxesSandboxIdSuspendMutationOptions<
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

export function createPostSandboxesSandboxIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxesSandboxIdSnapshotsMutationOptions<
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

export function createSandboxGroupsSandboxGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxGroupsSandboxGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPatchSandboxGroupsSandboxGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSandboxGroupsSandboxGroupIdMutationOptions<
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

export function createSandboxGroupsSandboxGroupIdCredentials<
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
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxGroupsSandboxGroupIdCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdCredentialsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostSandboxGroupsSandboxGroupIdCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxGroupsSandboxGroupIdCredentialsMutationOptions<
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

export function createSandboxGroupsSandboxGroupIdCredentialsCredentialId<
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
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdCredentialsCredentialIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationOptions<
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

export function createPatchSandboxGroupsSandboxGroupIdCredentialsCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSandboxGroupsSandboxGroupIdCredentialsCredentialIdMutationOptions<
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

export function createSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions<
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
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['credentials']>['versions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore<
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
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreMutationOptions<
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

export function createSandboxGroupsSandboxGroupIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdBuildsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSandboxGroupsSandboxGroupIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxGroupsSandboxGroupIdBuildsMutationOptions<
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

export function createSandboxGroupsSandboxGroupIdBuildsBuildId<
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
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdBuildsBuildIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteSandboxGroupsSandboxGroupIdBuildsBuildId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['builds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['builds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSandboxGroupsSandboxGroupIdBuildsBuildIdMutationOptions<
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

export function createSandboxGroupsSandboxGroupIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxGroupsSandboxGroupIdSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSandboxGroupsSandboxGroupIdSnapshotsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSandboxGroupsSandboxGroupIdSnapshotsSnapshotId<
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
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sandbox-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sandbox-groups']>['snapshots']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdMutationOptions<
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

export function createPostSandboxesSandboxIdRunsOperationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['runs']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  params2: () => Parameters<ReturnType<typeof client.sandboxes>['runs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxesSandboxIdRunsOperationTokenMutationOptions<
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

export function createPostSandboxesSandboxIdFilesOperationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandboxes>['files']>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  params2: () => Parameters<ReturnType<typeof client.sandboxes>['files']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSandboxesSandboxIdFilesOperationTokenMutationOptions<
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
