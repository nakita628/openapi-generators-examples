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

export function getAccessRequestsKey() {
  return ['access_requests'] as const
}

export function getAgentsKey() {
  return ['agents'] as const
}

export function getAllocationsKey() {
  return ['allocations'] as const
}

export function getAttachmentsKey() {
  return ['attachments'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getBudgetsKey() {
  return ['budgets'] as const
}

export function getCommandKey() {
  return ['command'] as const
}

export function getCustomFieldsKey() {
  return ['custom_fields'] as const
}

export function getCustomTypesKey() {
  return ['custom_types'] as const
}

export function getEnumOptionsKey() {
  return ['enum_options'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getGoalRelationshipsKey() {
  return ['goal_relationships'] as const
}

export function getGoalsKey() {
  return ['goals'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getMembershipsKey() {
  return ['memberships'] as const
}

export function getOooEntriesKey() {
  return ['ooo_entries'] as const
}

export function getOrganizationExportsKey() {
  return ['organization_exports'] as const
}

export function getPortfolioMembershipsKey() {
  return ['portfolio_memberships'] as const
}

export function getPortfoliosKey() {
  return ['portfolios'] as const
}

export function getProjectBriefsKey() {
  return ['project_briefs'] as const
}

export function getProjectMembershipsKey() {
  return ['project_memberships'] as const
}

export function getProjectPortfolioSettingsKey() {
  return ['project_portfolio_settings'] as const
}

export function getProjectStatusesKey() {
  return ['project_statuses'] as const
}

export function getProjectTemplatesKey() {
  return ['project_templates'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getRatesKey() {
  return ['rates'] as const
}

export function getReactionsKey() {
  return ['reactions'] as const
}

export function getRecordsKey() {
  return ['records'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getRuleTriggersKey() {
  return ['rule_triggers'] as const
}

export function getSectionsKey() {
  return ['sections'] as const
}

export function getStatusUpdatesKey() {
  return ['status_updates'] as const
}

export function getStoriesKey() {
  return ['stories'] as const
}

export function getTablesKey() {
  return ['tables'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTaskTemplatesKey() {
  return ['task_templates'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getTeamMembershipsKey() {
  return ['team_memberships'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTimePeriodsKey() {
  return ['time_periods'] as const
}

export function getTimeTrackingCategoriesKey() {
  return ['time_tracking_categories'] as const
}

export function getTimeTrackingEntriesKey() {
  return ['time_tracking_entries'] as const
}

export function getTimesheetApprovalStatusesKey() {
  return ['timesheet_approval_statuses'] as const
}

export function getUserTaskListsKey() {
  return ['user_task_lists'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkspaceMembershipsKey() {
  return ['workspace_memberships'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getAccessRequestsQueryKey(
  options: Parameters<typeof client.access_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access_requests', '/access_requests', keyArgs] as const
}

export function getAccessRequestsQueryOptions(
  options: Parameters<typeof client.access_requests.get>[0],
) {
  return {
    queryKey: getAccessRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.access_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccessRequests<
  TData = Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
          ReturnType<typeof getAccessRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.access_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccessRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.access_requests.get({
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

export function getPostAccessRequestsMutationKey() {
  return ['access_requests', '/access_requests', 'POST'] as const
}

export function getPostAccessRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.access_requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.access_requests.post>[0]
      options?: Parameters<typeof client.access_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.access_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.access_requests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.access_requests.post>[0]
            options?: Parameters<typeof client.access_requests.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccessRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccessRequestsAccessRequestGidApproveMutationKey() {
  return ['access_requests', '/access_requests/{access_request_gid}/approve', 'POST'] as const
}

export function getPostAccessRequestsAccessRequestGidApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.access_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsAccessRequestGidApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .access_requests(toValue(params))
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessRequestsAccessRequestGidApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.access_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccessRequestsAccessRequestGidApproveMutationOptions<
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

export function getPostAccessRequestsAccessRequestGidRejectMutationKey() {
  return ['access_requests', '/access_requests/{access_request_gid}/reject', 'POST'] as const
}

export function getPostAccessRequestsAccessRequestGidRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.access_requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsAccessRequestGidRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .access_requests(toValue(params))
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessRequestsAccessRequestGidReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.access_requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccessRequestsAccessRequestGidRejectMutationOptions<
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

export function getWorkspacesWorkspaceGidAgentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/agents', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidAgentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidAgentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .agents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidAgentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidAgentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .agents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgentsAgentGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agents>[0]>,
  options?: Parameters<ReturnType<typeof client.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/{agent_gid}', toValue(params), keyArgs] as const
}

export function getAgentsAgentGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agents>[0]>,
  options?: Parameters<ReturnType<typeof client.agents>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentsAgentGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgentsAgentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentsAgentGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentsAgentGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidAiStudioRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspace_gid}/ai_studio/runs', toValue(params)] as const
}

export function getWorkspacesWorkspaceGidAiStudioRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidAiStudioRunsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .ai_studio.runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidAiStudioRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidAiStudioRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidAiStudioRunsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .ai_studio.runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidAiStudioSeatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspace_gid}/ai_studio/seats', toValue(params)] as const
}

export function getWorkspacesWorkspaceGidAiStudioSeatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidAiStudioSeatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .ai_studio.seats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidAiStudioSeats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidAiStudioSeatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidAiStudioSeatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .ai_studio.seats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAllocationsAllocationGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>,
  options?: Parameters<ReturnType<typeof client.allocations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocations', '/allocations/{allocation_gid}', toValue(params), keyArgs] as const
}

export function getAllocationsAllocationGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>,
  options?: Parameters<ReturnType<typeof client.allocations>['get']>[0],
) {
  return {
    queryKey: computed(() => getAllocationsAllocationGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .allocations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAllocationsAllocationGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAllocationsAllocationGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAllocationsAllocationGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .allocations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAllocationsAllocationGidMutationKey() {
  return ['allocations', '/allocations/{allocation_gid}', 'PUT'] as const
}

export function getPutAllocationsAllocationGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.allocations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.allocations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAllocationsAllocationGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allocations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAllocationsAllocationGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.allocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.allocations>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAllocationsAllocationGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAllocationsAllocationGidMutationKey() {
  return ['allocations', '/allocations/{allocation_gid}', 'DELETE'] as const
}

export function getDeleteAllocationsAllocationGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.allocations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.allocations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAllocationsAllocationGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allocations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAllocationsAllocationGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.allocations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.allocations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.allocations>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAllocationsAllocationGidMutationOptions<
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

export function getAllocationsQueryKey(options?: Parameters<typeof client.allocations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocations', '/allocations', keyArgs] as const
}

export function getAllocationsQueryOptions(options?: Parameters<typeof client.allocations.get>[0]) {
  return {
    queryKey: getAllocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.allocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAllocations<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
          ReturnType<typeof getAllocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAllocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.allocations.get({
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

export function getPostAllocationsMutationKey() {
  return ['allocations', '/allocations', 'POST'] as const
}

export function getPostAllocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.allocations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.allocations.post>[0]
      options?: Parameters<typeof client.allocations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAllocations<
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.allocations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.allocations.post>[0]
            options?: Parameters<typeof client.allocations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAllocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAttachmentsAttachmentGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments/{attachment_gid}', toValue(params), keyArgs] as const
}

export function getAttachmentsAttachmentGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  return {
    queryKey: computed(() => getAttachmentsAttachmentGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .attachments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAttachmentsAttachmentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAttachmentsAttachmentGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .attachments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAttachmentsAttachmentGidMutationKey() {
  return ['attachments', '/attachments/{attachment_gid}', 'DELETE'] as const
}

export function getDeleteAttachmentsAttachmentGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttachmentsAttachmentGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttachmentsAttachmentGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attachments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAttachmentsAttachmentGidMutationOptions<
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

export function getAttachmentsQueryKey(options: Parameters<typeof client.attachments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments', keyArgs] as const
}

export function getAttachmentsQueryOptions(options: Parameters<typeof client.attachments.get>[0]) {
  return {
    queryKey: getAttachmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.attachments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
          ReturnType<typeof getAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAttachmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.attachments.get({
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

export function getPostAttachmentsMutationKey() {
  return ['attachments', '/attachments', 'POST'] as const
}

export function getPostAttachmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.attachments.post>[0]
      options?: Parameters<typeof client.attachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.attachments.post>[0]
            options?: Parameters<typeof client.attachments.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttachmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidAuditLogEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspace_gid}/audit_log_events', toValue(params)] as const
}

export function getWorkspacesWorkspaceGidAuditLogEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidAuditLogEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .audit_log_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidAuditLogEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidAuditLogEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .audit_log_events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBatchMutationKey() {
  return ['batch', '/batch', 'POST'] as const
}

export function getPostBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.post>[0]
      options?: Parameters<typeof client.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBudgetsQueryKey(options: Parameters<typeof client.budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets', keyArgs] as const
}

export function getBudgetsQueryOptions(options: Parameters<typeof client.budgets.get>[0]) {
  return {
    queryKey: getBudgetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.budgets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
          ReturnType<typeof getBudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBudgetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.budgets.get({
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

export function getPostBudgetsMutationKey() {
  return ['budgets', '/budgets', 'POST'] as const
}

export function getPostBudgetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.budgets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.budgets.post>[0]
      options?: Parameters<typeof client.budgets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBudgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.budgets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.budgets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.budgets.post>[0]
            options?: Parameters<typeof client.budgets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBudgetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBudgetsBudgetGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_gid}', toValue(params), keyArgs] as const
}

export function getBudgetsBudgetGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  return {
    queryKey: computed(() => getBudgetsBudgetGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .budgets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBudgetsBudgetGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBudgetsBudgetGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBudgetsBudgetGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .budgets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBudgetsBudgetGidMutationKey() {
  return ['budgets', '/budgets/{budget_gid}', 'PUT'] as const
}

export function getPutBudgetsBudgetGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.budgets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBudgetsBudgetGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.budgets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.budgets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBudgetsBudgetGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBudgetsBudgetGidMutationKey() {
  return ['budgets', '/budgets/{budget_gid}', 'DELETE'] as const
}

export function getDeleteBudgetsBudgetGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.budgets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.budgets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBudgetsBudgetGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.budgets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.budgets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.budgets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBudgetsBudgetGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommandCodingAgentSessionsMutationKey() {
  return ['command', '/command/coding_agent_sessions', 'POST'] as const
}

export function getPostCommandCodingAgentSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.command.coding_agent_sessions.post>[0]
      options?: Parameters<typeof client.command.coding_agent_sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandCodingAgentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.coding_agent_sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandCodingAgentSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.command.coding_agent_sessions.post>[0]
            options?: Parameters<typeof client.command.coding_agent_sessions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandCodingAgentSessionsMutationOptions<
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

export function getCommandCodingAgentSessionsSessionGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.coding_agent_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'command',
    '/command/coding_agent_sessions/{session_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCommandCodingAgentSessionsSessionGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.coding_agent_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandCodingAgentSessionsSessionGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .coding_agent_sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandCodingAgentSessionsSessionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.coding_agent_sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandCodingAgentSessionsSessionGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCommandCodingAgentSessionsSessionGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .coding_agent_sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommandCodingAgentsQueryKey(
  options?: Parameters<typeof client.command.coding_agents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/coding_agents', keyArgs] as const
}

export function getCommandCodingAgentsQueryOptions(
  options?: Parameters<typeof client.command.coding_agents.get>[0],
) {
  return {
    queryKey: getCommandCodingAgentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command.coding_agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommandCodingAgents<
  TData = Extract<
    Awaited<ReturnType<typeof client.command.coding_agents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.coding_agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.command.coding_agents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.command.coding_agents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandCodingAgentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.command.coding_agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommandCodingAgentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command.coding_agents.get({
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

export function getPostCommandLabelsMutationKey() {
  return ['command', '/command/labels', 'POST'] as const
}

export function getPostCommandLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.command.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.command.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.command.labels.post>[0]
      options?: Parameters<typeof client.command.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.command.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.command.labels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.command.labels.post>[0]
            options?: Parameters<typeof client.command.labels.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandLabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommandLabelsLabelGidMutationKey() {
  return ['command', '/command/labels/{label_gid}', 'DELETE'] as const
}

export function getDeleteCommandLabelsLabelGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.labels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.command.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.command.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandLabelsLabelGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.labels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandLabelsLabelGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.command.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.labels>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommandLabelsLabelGidMutationOptions<TError, TOnMutateResult>(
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

export function getCommandReleasesQueryKey(
  options: Parameters<typeof client.command.releases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases', keyArgs] as const
}

export function getCommandReleasesQueryOptions(
  options: Parameters<typeof client.command.releases.get>[0],
) {
  return {
    queryKey: getCommandReleasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command.releases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommandReleases<
  TData = Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
          ReturnType<typeof getCommandReleasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.command.releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommandReleasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command.releases.get({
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

export function getPostCommandReleasesMutationKey() {
  return ['command', '/command/releases', 'POST'] as const
}

export function getPostCommandReleasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.command.releases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.command.releases.post>[0]
      options?: Parameters<typeof client.command.releases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.releases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.command.releases.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.command.releases.post>[0]
            options?: Parameters<typeof client.command.releases.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandReleasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandReleasesReleaseGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases/{release_gid}', toValue(params), keyArgs] as const
}

export function getCommandReleasesReleaseGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandReleasesReleaseGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .releases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandReleasesReleaseGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandReleasesReleaseGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommandReleasesReleaseGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .releases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommandReleasesReleaseGidMutationKey() {
  return ['command', '/command/releases/{release_gid}', 'PUT'] as const
}

export function getPutCommandReleasesReleaseGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.releases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.command.releases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommandReleasesReleaseGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.releases(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommandReleasesReleaseGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.command.releases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.releases>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommandReleasesReleaseGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCommandReleasesReleaseGidMutationKey() {
  return ['command', '/command/releases/{release_gid}', 'DELETE'] as const
}

export function getDeleteCommandReleasesReleaseGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.command.releases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.command.releases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandReleasesReleaseGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.releases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandReleasesReleaseGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.command.releases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.releases>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommandReleasesReleaseGidMutationOptions<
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

export function getCommandReleasesReleaseGidTicketsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases/{release_gid}/tickets', toValue(params), keyArgs] as const
}

export function getCommandReleasesReleaseGidTicketsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandReleasesReleaseGidTicketsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .releases(toValue(params))
        .tickets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandReleasesReleaseGidTickets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandReleasesReleaseGidTicketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommandReleasesReleaseGidTicketsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .releases(toValue(params))
          .tickets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCommandReleasesReleaseGidTicketsAddMutationKey() {
  return ['command', '/command/releases/{release_gid}/tickets/add', 'POST'] as const
}

export function getPostCommandReleasesReleaseGidTicketsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.releases>['tickets']['add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandReleasesReleaseGidTicketsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .releases(toValue(params))
        .tickets.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandReleasesReleaseGidTicketsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['add']['post']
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
  const mutationDefaults = getPostCommandReleasesReleaseGidTicketsAddMutationOptions<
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

export function getPostCommandReleasesReleaseGidTicketsRemoveMutationKey() {
  return ['command', '/command/releases/{release_gid}/tickets/remove', 'POST'] as const
}

export function getPostCommandReleasesReleaseGidTicketsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.command.releases>['tickets']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandReleasesReleaseGidTicketsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .releases(toValue(params))
        .tickets.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandReleasesReleaseGidTicketsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['remove']['post']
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
  const mutationDefaults = getPostCommandReleasesReleaseGidTicketsRemoveMutationOptions<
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

export function getPostCommandReleasesReleaseGidTeamspacesAddMutationKey() {
  return ['command', '/command/releases/{release_gid}/teamspaces/add', 'POST'] as const
}

export function getPostCommandReleasesReleaseGidTeamspacesAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandReleasesReleaseGidTeamspacesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .releases(toValue(params))
        .teamspaces.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandReleasesReleaseGidTeamspacesAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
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
  const mutationDefaults = getPostCommandReleasesReleaseGidTeamspacesAddMutationOptions<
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

export function getPostCommandReleasesReleaseGidTeamspacesRemoveMutationKey() {
  return ['command', '/command/releases/{release_gid}/teamspaces/remove', 'POST'] as const
}

export function getPostCommandReleasesReleaseGidTeamspacesRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandReleasesReleaseGidTeamspacesRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .releases(toValue(params))
        .teamspaces.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandReleasesReleaseGidTeamspacesRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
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
  const mutationDefaults = getPostCommandReleasesReleaseGidTeamspacesRemoveMutationOptions<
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

export function getCommandTeamspacesQueryKey(
  options: Parameters<typeof client.command.teamspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces', keyArgs] as const
}

export function getCommandTeamspacesQueryOptions(
  options: Parameters<typeof client.command.teamspaces.get>[0],
) {
  return {
    queryKey: getCommandTeamspacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command.teamspaces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommandTeamspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.command.teamspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.command.teamspaces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.command.teamspaces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandTeamspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.command.teamspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommandTeamspacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command.teamspaces.get({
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

export function getPostCommandTeamspacesMutationKey() {
  return ['command', '/command/teamspaces', 'POST'] as const
}

export function getPostCommandTeamspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.command.teamspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.command.teamspaces.post>[0]
      options?: Parameters<typeof client.command.teamspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandTeamspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.teamspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandTeamspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.command.teamspaces.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.command.teamspaces.post>[0]
            options?: Parameters<typeof client.command.teamspaces.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandTeamspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandTeamspacesTeamspaceGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces/{teamspace_gid}', toValue(params), keyArgs] as const
}

export function getCommandTeamspacesTeamspaceGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandTeamspacesTeamspaceGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .teamspaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandTeamspacesTeamspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandTeamspacesTeamspaceGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommandTeamspacesTeamspaceGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .teamspaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommandTeamspacesTeamspaceGidMutationKey() {
  return ['command', '/command/teamspaces/{teamspace_gid}', 'PUT'] as const
}

export function getPutCommandTeamspacesTeamspaceGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommandTeamspacesTeamspaceGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.teamspaces(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommandTeamspacesTeamspaceGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommandTeamspacesTeamspaceGidMutationOptions<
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

export function getDeleteCommandTeamspacesTeamspaceGidMutationKey() {
  return ['command', '/command/teamspaces/{teamspace_gid}', 'DELETE'] as const
}

export function getDeleteCommandTeamspacesTeamspaceGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandTeamspacesTeamspaceGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.teamspaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandTeamspacesTeamspaceGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommandTeamspacesTeamspaceGidMutationOptions<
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

export function getCommandTeamspacesTeamspaceGidTicketsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'command',
    '/command/teamspaces/{teamspace_gid}/tickets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCommandTeamspacesTeamspaceGidTicketsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandTeamspacesTeamspaceGidTicketsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .teamspaces(toValue(params))
        .tickets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandTeamspacesTeamspaceGidTickets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.teamspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandTeamspacesTeamspaceGidTicketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCommandTeamspacesTeamspaceGidTicketsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .teamspaces(toValue(params))
          .tickets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCommandTicketsMutationKey() {
  return ['command', '/command/tickets', 'POST'] as const
}

export function getPostCommandTicketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.command.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.command.tickets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.command.tickets.post>[0]
      options?: Parameters<typeof client.command.tickets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandTicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.command.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.command.tickets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.command.tickets.post>[0]
            options?: Parameters<typeof client.command.tickets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandTicketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommandTicketsTicketGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/tickets/{ticket_gid}', toValue(params), keyArgs] as const
}

export function getCommandTicketsTicketGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandTicketsTicketGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .tickets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandTicketsTicketGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandTicketsTicketGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommandTicketsTicketGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .tickets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommandTicketsTicketGidMutationKey() {
  return ['command', '/command/tickets/{ticket_gid}', 'PUT'] as const
}

export function getPutCommandTicketsTicketGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.tickets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.command.tickets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommandTicketsTicketGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.tickets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommandTicketsTicketGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.command.tickets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.tickets>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommandTicketsTicketGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCommandTicketsTicketGidMutationKey() {
  return ['command', '/command/tickets/{ticket_gid}', 'DELETE'] as const
}

export function getDeleteCommandTicketsTicketGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandTicketsTicketGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.tickets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandTicketsTicketGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommandTicketsTicketGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostCommandTicketsTicketGidLabelsAddMutationKey() {
  return ['command', '/command/tickets/{ticket_gid}/labels/add', 'POST'] as const
}

export function getPostCommandTicketsTicketGidLabelsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandTicketsTicketGidLabelsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .tickets(toValue(params))
        .labels.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandTicketsTicketGidLabelsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.command.tickets>['labels']['add']['post']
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
  const mutationDefaults = getPostCommandTicketsTicketGidLabelsAddMutationOptions<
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

export function getPostCommandTicketsTicketGidLabelsRemoveMutationKey() {
  return ['command', '/command/tickets/{ticket_gid}/labels/remove', 'POST'] as const
}

export function getPostCommandTicketsTicketGidLabelsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandTicketsTicketGidLabelsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .tickets(toValue(params))
        .labels.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandTicketsTicketGidLabelsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.command.tickets>['labels']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.tickets>['labels']['remove']['post']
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
  const mutationDefaults = getPostCommandTicketsTicketGidLabelsRemoveMutationOptions<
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

export function getCommandTodosTodoGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>,
  options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/todos/{todo_gid}', toValue(params), keyArgs] as const
}

export function getCommandTodosTodoGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>,
  options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommandTodosTodoGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.command
        .todos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommandTodosTodoGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommandTodosTodoGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommandTodosTodoGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.command
          .todos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommandTodosTodoGidMutationKey() {
  return ['command', '/command/todos/{todo_gid}', 'PUT'] as const
}

export function getPutCommandTodosTodoGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.todos>['put']>[0]
      options?: Parameters<ReturnType<typeof client.command.todos>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommandTodosTodoGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.todos(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommandTodosTodoGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.command.todos>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.todos>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommandTodosTodoGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommandTodosTodoGidMutationKey() {
  return ['command', '/command/todos/{todo_gid}', 'DELETE'] as const
}

export function getDeleteCommandTodosTodoGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.command.todos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.command.todos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommandTodosTodoGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command.todos(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommandTodosTodoGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.todos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.command.todos>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.todos>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommandTodosTodoGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostCommandTicketsTicketGidTodosMutationKey() {
  return ['command', '/command/tickets/{ticket_gid}/todos', 'POST'] as const
}

export function getPostCommandTicketsTicketGidTodosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommandTicketsTicketGidTodosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.command
        .tickets(toValue(params))
        .todos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommandTicketsTicketGidTodos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.command.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[0]
            options?: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommandTicketsTicketGidTodosMutationOptions<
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

export function getProjectsProjectGidCustomFieldSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_gid}/custom_field_settings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectsProjectGidCustomFieldSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidCustomFieldSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectGidCustomFieldSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .custom_field_settings.get({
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

export function getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolios',
    '/portfolios/{portfolio_gid}/custom_field_settings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortfoliosPortfolioGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portfolios(toValue(params))
          .custom_field_settings.get({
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

export function getGoalsGoalGidCustomFieldSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/custom_field_settings', toValue(params), keyArgs] as const
}

export function getGoalsGoalGidCustomFieldSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getGoalsGoalGidCustomFieldSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .goals(toValue(params))
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGoalsGoalGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoalsGoalGidCustomFieldSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGoalsGoalGidCustomFieldSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .goals(toValue(params))
          .custom_field_settings.get({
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

export function getTeamsTeamGidCustomFieldSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/custom_field_settings', toValue(params), keyArgs] as const
}

export function getTeamsTeamGidCustomFieldSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamGidCustomFieldSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamGidCustomFieldSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamGidCustomFieldSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .custom_field_settings.get({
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

export function getPostCustomFieldsMutationKey() {
  return ['custom_fields', '/custom_fields', 'POST'] as const
}

export function getPostCustomFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.custom_fields.post>[0]
      options?: Parameters<typeof client.custom_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.custom_fields.post>[0]
            options?: Parameters<typeof client.custom_fields.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomFieldsCustomFieldGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_fields', '/custom_fields/{custom_field_gid}', toValue(params), keyArgs] as const
}

export function getCustomFieldsCustomFieldGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomFieldsCustomFieldGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_fields(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomFieldsCustomFieldGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomFieldsCustomFieldGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCustomFieldsCustomFieldGidMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', 'PUT'] as const
}

export function getPutCustomFieldsCustomFieldGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
      options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomFieldsCustomFieldGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
            options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomFieldsCustomFieldGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCustomFieldsCustomFieldGidMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', 'DELETE'] as const
}

export function getDeleteCustomFieldsCustomFieldGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomFieldsCustomFieldGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_fields(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomFieldsCustomFieldGidMutationOptions<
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

export function getWorkspacesWorkspaceGidCustomFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/custom_fields',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidCustomFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidCustomFieldsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .custom_fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceGidCustomFieldsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .custom_fields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}/enum_options', 'POST'] as const
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
      options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsCustomFieldGidEnumOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .custom_fields(toValue(params))
        .enum_options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomFieldsCustomFieldGidEnumOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
            options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomFieldsCustomFieldGidEnumOptionsMutationOptions<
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

export function getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}/enum_options/insert', 'POST'] as const
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .custom_fields(toValue(params))
        .enum_options.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomFieldsCustomFieldGidEnumOptionsInsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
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
  const mutationDefaults = getPostCustomFieldsCustomFieldGidEnumOptionsInsertMutationOptions<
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

export function getPutEnumOptionsEnumOptionGidMutationKey() {
  return ['enum_options', '/enum_options/{enum_option_gid}', 'PUT'] as const
}

export function getPutEnumOptionsEnumOptionGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.enum_options>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
      options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnumOptionsEnumOptionGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enum_options(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnumOptionsEnumOptionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.enum_options>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
            options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEnumOptionsEnumOptionGidMutationOptions<TError, TOnMutateResult>(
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

export function getCustomTypesQueryKey(options?: Parameters<typeof client.custom_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_types', '/custom_types', keyArgs] as const
}

export function getCustomTypesQueryOptions(
  options?: Parameters<typeof client.custom_types.get>[0],
) {
  return {
    queryKey: getCustomTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.custom_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomTypes<
  TData = Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custom_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.custom_types.get({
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

export function getCustomTypesCustomTypeGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_types>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_types', '/custom_types/{custom_type_gid}', toValue(params), keyArgs] as const
}

export function getCustomTypesCustomTypeGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_types>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomTypesCustomTypeGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomTypesCustomTypeGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomTypesCustomTypeGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomTypesCustomTypeGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getPostExportsGraphMutationKey() {
  return ['exports', '/exports/graph', 'POST'] as const
}

export function getPostExportsGraphMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.graph.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.graph.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.graph.post>[0]
      options?: Parameters<typeof client.exports.graph.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.graph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportsGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.graph.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.graph.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.graph.post>[0]
            options?: Parameters<typeof client.exports.graph.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportsGraphMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportsResourceMutationKey() {
  return ['exports', '/exports/resource', 'POST'] as const
}

export function getPostExportsResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.resource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.resource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.resource.post>[0]
      options?: Parameters<typeof client.exports.resource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.resource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportsResource<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.resource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.exports.resource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.exports.resource.post>[0]
            options?: Parameters<typeof client.exports.resource.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportsResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGoalRelationshipsGoalRelationshipGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.goal_relationships>[0]>,
  options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'goal_relationships',
    '/goal_relationships/{goal_relationship_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGoalRelationshipsGoalRelationshipGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.goal_relationships>[0]>,
  options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0],
) {
  return {
    queryKey: computed(() => getGoalRelationshipsGoalRelationshipGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .goal_relationships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGoalRelationshipsGoalRelationshipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goal_relationships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGoalRelationshipsGoalRelationshipGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .goal_relationships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGoalRelationshipsGoalRelationshipGidMutationKey() {
  return ['goal_relationships', '/goal_relationships/{goal_relationship_gid}', 'PUT'] as const
}

export function getPutGoalRelationshipsGoalRelationshipGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goal_relationships>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
      options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGoalRelationshipsGoalRelationshipGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goal_relationships(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGoalRelationshipsGoalRelationshipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goal_relationships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGoalRelationshipsGoalRelationshipGidMutationOptions<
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

export function getGoalRelationshipsQueryKey(
  options: Parameters<typeof client.goal_relationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goal_relationships', '/goal_relationships', keyArgs] as const
}

export function getGoalRelationshipsQueryOptions(
  options: Parameters<typeof client.goal_relationships.get>[0],
) {
  return {
    queryKey: getGoalRelationshipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.goal_relationships.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGoalRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.goal_relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.goal_relationships.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.goal_relationships.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoalRelationshipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goal_relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGoalRelationshipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.goal_relationships.get({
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

export function getPostGoalsGoalGidAddSupportingRelationshipMutationKey() {
  return ['goals', '/goals/{goal_gid}/addSupportingRelationship', 'POST'] as const
}

export function getPostGoalsGoalGidAddSupportingRelationshipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidAddSupportingRelationshipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(toValue(params))
        .addSupportingRelationship.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidAddSupportingRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.goals>['addSupportingRelationship']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['addSupportingRelationship']['post']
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
  const mutationDefaults = getPostGoalsGoalGidAddSupportingRelationshipMutationOptions<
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

export function getPostGoalsGoalGidRemoveSupportingRelationshipMutationKey() {
  return ['goals', '/goals/{goal_gid}/removeSupportingRelationship', 'POST'] as const
}

export function getPostGoalsGoalGidRemoveSupportingRelationshipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidRemoveSupportingRelationshipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(toValue(params))
        .removeSupportingRelationship.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidRemoveSupportingRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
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
  const mutationDefaults = getPostGoalsGoalGidRemoveSupportingRelationshipMutationOptions<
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

export function getGoalsGoalGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}', toValue(params), keyArgs] as const
}

export function getGoalsGoalGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['get']>[0],
) {
  return {
    queryKey: computed(() => getGoalsGoalGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .goals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGoalsGoalGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoalsGoalGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGoalsGoalGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .goals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGoalsGoalGidMutationKey() {
  return ['goals', '/goals/{goal_gid}', 'PUT'] as const
}

export function getPutGoalsGoalGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['put']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGoalsGoalGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['put']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGoalsGoalGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGoalsGoalGidMutationKey() {
  return ['goals', '/goals/{goal_gid}', 'DELETE'] as const
}

export function getDeleteGoalsGoalGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGoalsGoalGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGoalsGoalGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGoalsQueryKey(options?: Parameters<typeof client.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals', keyArgs] as const
}

export function getGoalsQueryOptions(options?: Parameters<typeof client.goals.get>[0]) {
  return {
    queryKey: getGoalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.goals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
          ReturnType<typeof getGoalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGoalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.goals.get({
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

export function getPostGoalsMutationKey() {
  return ['goals', '/goals', 'POST'] as const
}

export function getPostGoalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.goals.post>[0]
      options?: Parameters<typeof client.goals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoals<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.goals.post>[0]
            options?: Parameters<typeof client.goals.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGoalsGoalGidSetMetricMutationKey() {
  return ['goals', '/goals/{goal_gid}/setMetric', 'POST'] as const
}

export function getPostGoalsGoalGidSetMetricMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidSetMetricMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(toValue(params)).setMetric.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidSetMetric<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidSetMetricMutationOptions<TError, TOnMutateResult>(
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

export function getPostGoalsGoalGidSetMetricCurrentValueMutationKey() {
  return ['goals', '/goals/{goal_gid}/setMetricCurrentValue', 'POST'] as const
}

export function getPostGoalsGoalGidSetMetricCurrentValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidSetMetricCurrentValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(toValue(params))
        .setMetricCurrentValue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidSetMetricCurrentValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['setMetricCurrentValue']['post']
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
  const mutationDefaults = getPostGoalsGoalGidSetMetricCurrentValueMutationOptions<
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

export function getPostGoalsGoalGidAddFollowersMutationKey() {
  return ['goals', '/goals/{goal_gid}/addFollowers', 'POST'] as const
}

export function getPostGoalsGoalGidAddFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidAddFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(toValue(params)).addFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidAddFollowersMutationOptions<TError, TOnMutateResult>(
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

export function getPostGoalsGoalGidRemoveFollowersMutationKey() {
  return ['goals', '/goals/{goal_gid}/removeFollowers', 'POST'] as const
}

export function getPostGoalsGoalGidRemoveFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidRemoveFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(toValue(params))
        .removeFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidRemoveFollowersMutationOptions<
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

export function getGoalsGoalGidParentGoalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/parentGoals', toValue(params), keyArgs] as const
}

export function getGoalsGoalGidParentGoalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0],
) {
  return {
    queryKey: computed(() => getGoalsGoalGidParentGoalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .goals(toValue(params))
        .parentGoals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGoalsGoalGidParentGoals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGoalsGoalGidParentGoalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .goals(toValue(params))
          .parentGoals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGoalsGoalGidAddCustomFieldSettingMutationKey() {
  return ['goals', '/goals/{goal_gid}/addCustomFieldSetting', 'POST'] as const
}

export function getPostGoalsGoalGidAddCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidAddCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(toValue(params))
        .addCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['addCustomFieldSetting']['post']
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
  const mutationDefaults = getPostGoalsGoalGidAddCustomFieldSettingMutationOptions<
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

export function getPostGoalsGoalGidRemoveCustomFieldSettingMutationKey() {
  return ['goals', '/goals/{goal_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function getPostGoalsGoalGidRemoveCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidRemoveCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .goals(toValue(params))
        .removeCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']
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
  const mutationDefaults = getPostGoalsGoalGidRemoveCustomFieldSettingMutationOptions<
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

export function getJobsJobGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/{job_gid}', toValue(params), keyArgs] as const
}

export function getJobsJobGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsJobGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsJobGid<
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
          ReturnType<typeof getJobsJobGidQueryKey>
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
      queryKey: computed(() => getJobsJobGidQueryKey(params, clientOptions)),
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

export function getMembershipsQueryKey(options?: Parameters<typeof client.memberships.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memberships', '/memberships', keyArgs] as const
}

export function getMembershipsQueryOptions(options?: Parameters<typeof client.memberships.get>[0]) {
  return {
    queryKey: getMembershipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
          ReturnType<typeof getMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMembershipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.memberships.get({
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

export function getPostMembershipsMutationKey() {
  return ['memberships', '/memberships', 'POST'] as const
}

export function getPostMembershipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.memberships.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.memberships.post>[0]
      options?: Parameters<typeof client.memberships.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.memberships.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.memberships.post>[0]
            options?: Parameters<typeof client.memberships.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembershipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMembershipsMembershipGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>,
) {
  return ['memberships', '/memberships/{membership_gid}', toValue(params)] as const
}

export function getMembershipsMembershipGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.memberships>['get']>[0],
) {
  return {
    queryKey: computed(() => getMembershipsMembershipGidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .memberships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMembershipsMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMembershipsMembershipGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMembershipsMembershipGidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .memberships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMembershipsMembershipGidMutationKey() {
  return ['memberships', '/memberships/{membership_gid}', 'PUT'] as const
}

export function getPutMembershipsMembershipGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
      options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembershipsMembershipGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memberships(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembershipsMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembershipsMembershipGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMembershipsMembershipGidMutationKey() {
  return ['memberships', '/memberships/{membership_gid}', 'DELETE'] as const
}

export function getDeleteMembershipsMembershipGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembershipsMembershipGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memberships(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembershipsMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.memberships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMembershipsMembershipGidMutationOptions<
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

export function getUsersUserGidNotificationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/notifications', toValue(params), keyArgs] as const
}

export function getUsersUserGidNotificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidNotificationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .notifications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGidNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserGidNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserGidNotificationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .notifications.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUsersUserGidNotificationsMarkReadMutationKey() {
  return ['users', '/users/{user_gid}/notifications/markRead', 'POST'] as const
}

export function getPostUsersUserGidNotificationsMarkReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['notifications']['markRead']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['notifications']['markRead']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserGidNotificationsMarkReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .notifications.markRead.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserGidNotificationsMarkRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.users>['notifications']['markRead']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['notifications']['markRead']['post']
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
  const mutationDefaults = getPostUsersUserGidNotificationsMarkReadMutationOptions<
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

export function getPostUsersUserGidNotificationsMarkUnreadMutationKey() {
  return ['users', '/users/{user_gid}/notifications/markUnread', 'POST'] as const
}

export function getPostUsersUserGidNotificationsMarkUnreadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['notifications']['markUnread']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.users>['notifications']['markUnread']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserGidNotificationsMarkUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(toValue(params))
        .notifications.markUnread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserGidNotificationsMarkUnread<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.users>['notifications']['markUnread']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['notifications']['markUnread']['post']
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
  const mutationDefaults = getPostUsersUserGidNotificationsMarkUnreadMutationOptions<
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

export function getOooEntriesOooEntryGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', toValue(params), keyArgs] as const
}

export function getOooEntriesOooEntryGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0],
) {
  return {
    queryKey: computed(() => getOooEntriesOooEntryGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ooo_entries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOooEntriesOooEntryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOooEntriesOooEntryGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOooEntriesOooEntryGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ooo_entries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOooEntriesOooEntryGidMutationKey() {
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', 'PUT'] as const
}

export function getPutOooEntriesOooEntryGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ooo_entries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ooo_entries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOooEntriesOooEntryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ooo_entries(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOooEntriesOooEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ooo_entries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ooo_entries>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOooEntriesOooEntryGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOooEntriesOooEntryGidMutationKey() {
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', 'DELETE'] as const
}

export function getDeleteOooEntriesOooEntryGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOooEntriesOooEntryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ooo_entries(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOooEntriesOooEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ooo_entries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOooEntriesOooEntryGidMutationOptions<TError, TOnMutateResult>(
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

export function getOooEntriesQueryKey(options: Parameters<typeof client.ooo_entries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ooo_entries', '/ooo_entries', keyArgs] as const
}

export function getOooEntriesQueryOptions(options: Parameters<typeof client.ooo_entries.get>[0]) {
  return {
    queryKey: getOooEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ooo_entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOooEntries<
  TData = Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
          ReturnType<typeof getOooEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ooo_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOooEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ooo_entries.get({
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

export function getPostOooEntriesMutationKey() {
  return ['ooo_entries', '/ooo_entries', 'POST'] as const
}

export function getPostOooEntriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ooo_entries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ooo_entries.post>[0]
      options?: Parameters<typeof client.ooo_entries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOooEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ooo_entries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOooEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ooo_entries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ooo_entries.post>[0]
            options?: Parameters<typeof client.ooo_entries.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOooEntriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationExportsMutationKey() {
  return ['organization_exports', '/organization_exports', 'POST'] as const
}

export function getPostOrganizationExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization_exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization_exports.post>[0]
      options?: Parameters<typeof client.organization_exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization_exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationExports<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization_exports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.organization_exports.post>[0]
            options?: Parameters<typeof client.organization_exports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationExportsOrganizationExportGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organization_exports>[0]>,
  options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organization_exports',
    '/organization_exports/{organization_export_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationExportsOrganizationExportGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organization_exports>[0]>,
  options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationExportsOrganizationExportGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organization_exports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationExportsOrganizationExportGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization_exports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationExportsOrganizationExportGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organization_exports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortfolioMembershipsQueryKey(
  options?: Parameters<typeof client.portfolio_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolio_memberships', '/portfolio_memberships', keyArgs] as const
}

export function getPortfolioMembershipsQueryOptions(
  options?: Parameters<typeof client.portfolio_memberships.get>[0],
) {
  return {
    queryKey: getPortfolioMembershipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.portfolio_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfolioMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portfolio_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPortfolioMembershipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.portfolio_memberships.get({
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

export function getPortfolioMembershipsPortfolioMembershipGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolio_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolio_memberships',
    '/portfolio_memberships/{portfolio_membership_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPortfolioMembershipsPortfolioMembershipGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolio_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPortfolioMembershipsPortfolioMembershipGidQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portfolio_memberships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortfolioMembershipsPortfolioMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolio_memberships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPortfolioMembershipsPortfolioMembershipGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portfolio_memberships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolios',
    '/portfolios/{portfolio_gid}/portfolio_memberships',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .portfolio_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortfoliosPortfolioGidPortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portfolios(toValue(params))
          .portfolio_memberships.get({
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

export function getPortfoliosQueryKey(options: Parameters<typeof client.portfolios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios', keyArgs] as const
}

export function getPortfoliosQueryOptions(options: Parameters<typeof client.portfolios.get>[0]) {
  return {
    queryKey: getPortfoliosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.portfolios.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePortfolios<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
          ReturnType<typeof getPortfoliosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.portfolios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPortfoliosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.portfolios.get({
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

export function getPostPortfoliosMutationKey() {
  return ['portfolios', '/portfolios', 'POST'] as const
}

export function getPostPortfoliosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portfolios.post>[0]
      options?: Parameters<typeof client.portfolios.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfolios<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.portfolios.post>[0]
            options?: Parameters<typeof client.portfolios.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios/{portfolio_gid}', toValue(params), keyArgs] as const
}

export function getPortfoliosPortfolioGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0],
) {
  return {
    queryKey: computed(() => getPortfoliosPortfolioGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortfoliosPortfolioGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortfoliosPortfolioGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portfolios(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPortfoliosPortfolioGidMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}', 'PUT'] as const
}

export function getPutPortfoliosPortfolioGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPortfoliosPortfolioGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPortfoliosPortfolioGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPortfoliosPortfolioGidMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePortfoliosPortfolioGidMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}', 'DELETE'] as const
}

export function getDeletePortfoliosPortfolioGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePortfoliosPortfolioGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePortfoliosPortfolioGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePortfoliosPortfolioGidMutationOptions<TError, TOnMutateResult>(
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

export function getPortfoliosPortfolioGidItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios/{portfolio_gid}/items', toValue(params), keyArgs] as const
}

export function getPortfoliosPortfolioGidItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getPortfoliosPortfolioGidItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortfoliosPortfolioGidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortfoliosPortfolioGidItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portfolios(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPortfoliosPortfolioGidAddItemMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addItem', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidAddItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidAddItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(toValue(params)).addItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidAddItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidAddItemMutationOptions<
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

export function getPostPortfoliosPortfolioGidRemoveItemMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeItem', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidRemoveItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidRemoveItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .removeItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidRemoveItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidRemoveItemMutationOptions<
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

export function getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addCustomFieldSetting', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .addCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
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
  const mutationDefaults = getPostPortfoliosPortfolioGidAddCustomFieldSettingMutationOptions<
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

export function getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .removeCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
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
  const mutationDefaults = getPostPortfoliosPortfolioGidRemoveCustomFieldSettingMutationOptions<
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

export function getPostPortfoliosPortfolioGidAddMembersMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addMembers', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidAddMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidAddMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .addMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidAddMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidAddMembersMutationOptions<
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

export function getPostPortfoliosPortfolioGidRemoveMembersMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeMembers', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidRemoveMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidRemoveMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .removeMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidRemoveMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidRemoveMembersMutationOptions<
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

export function getPostPortfoliosPortfolioGidDuplicateMutationKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/duplicate', 'POST'] as const
}

export function getPostPortfoliosPortfolioGidDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortfoliosPortfolioGidDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portfolios(toValue(params)).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortfoliosPortfolioGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortfoliosPortfolioGidDuplicateMutationOptions<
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

export function getProjectBriefsProjectBriefGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>,
  options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_briefs',
    '/project_briefs/{project_brief_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectBriefsProjectBriefGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>,
  options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectBriefsProjectBriefGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project_briefs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectBriefsProjectBriefGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectBriefsProjectBriefGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project_briefs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectBriefsProjectBriefGidMutationKey() {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', 'PUT'] as const
}

export function getPutProjectBriefsProjectBriefGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectBriefsProjectBriefGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_briefs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectBriefsProjectBriefGidMutationOptions<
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

export function getDeleteProjectBriefsProjectBriefGidMutationKey() {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', 'DELETE'] as const
}

export function getDeleteProjectBriefsProjectBriefGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectBriefsProjectBriefGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_briefs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_briefs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectBriefsProjectBriefGidMutationOptions<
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

export function getPostProjectsProjectGidProjectBriefsMutationKey() {
  return ['projects', '/projects/{project_gid}/project_briefs', 'POST'] as const
}

export function getPostProjectsProjectGidProjectBriefsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidProjectBriefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .project_briefs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidProjectBriefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidProjectBriefsMutationOptions<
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

export function getProjectMembershipsProjectMembershipGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_memberships',
    '/project_memberships/{project_membership_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectMembershipsProjectMembershipGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectMembershipsProjectMembershipGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project_memberships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectMembershipsProjectMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_memberships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectMembershipsProjectMembershipGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project_memberships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectGidProjectMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_gid}/project_memberships',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectsProjectGidProjectMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidProjectMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .project_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidProjectMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectGidProjectMembershipsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .project_memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project_portfolio_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_portfolio_settings',
    '/project_portfolio_settings/{project_portfolio_setting_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectPortfolioSettingsProjectPortfolioSettingGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project_portfolio_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project_portfolio_settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectPortfolioSettingsProjectPortfolioSettingGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_portfolio_settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project_portfolio_settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectPortfolioSettingsProjectPortfolioSettingGidMutationKey() {
  return [
    'project_portfolio_settings',
    '/project_portfolio_settings/{project_portfolio_setting_gid}',
    'PUT',
  ] as const
}

export function getPutProjectPortfolioSettingsProjectPortfolioSettingGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project_portfolio_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectPortfolioSettingsProjectPortfolioSettingGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project_portfolio_settings(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectPortfolioSettingsProjectPortfolioSettingGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_portfolio_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectPortfolioSettingsProjectPortfolioSettingGidMutationOptions<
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

export function getProjectsProjectGidProjectPortfolioSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_gid}/project_portfolio_settings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectsProjectGidProjectPortfolioSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectGidProjectPortfolioSettingsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .project_portfolio_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidProjectPortfolioSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidProjectPortfolioSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectGidProjectPortfolioSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .project_portfolio_settings.get({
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

export function getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<
    ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolios',
    '/portfolios/{portfolio_gid}/project_portfolio_settings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPortfoliosPortfolioGidProjectPortfolioSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: Parameters<
    ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portfolios(toValue(params))
        .project_portfolio_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortfoliosPortfolioGidProjectPortfolioSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portfolios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portfolios(toValue(params))
          .project_portfolio_settings.get({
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

export function getProjectStatusesProjectStatusGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project_statuses>[0]>,
  options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_statuses',
    '/project_statuses/{project_status_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectStatusesProjectStatusGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project_statuses>[0]>,
  options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectStatusesProjectStatusGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project_statuses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectStatusesProjectStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_statuses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectStatusesProjectStatusGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project_statuses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectStatusesProjectStatusGidMutationKey() {
  return ['project_statuses', '/project_statuses/{project_status_gid}', 'DELETE'] as const
}

export function getDeleteProjectStatusesProjectStatusGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project_statuses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectStatusesProjectStatusGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_statuses(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectStatusesProjectStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_statuses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectStatusesProjectStatusGidMutationOptions<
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

export function getProjectsProjectGidProjectStatusesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/project_statuses', toValue(params), keyArgs] as const
}

export function getProjectsProjectGidProjectStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidProjectStatusesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .project_statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidProjectStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectGidProjectStatusesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .project_statuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidProjectStatusesMutationKey() {
  return ['projects', '/projects/{project_gid}/project_statuses', 'POST'] as const
}

export function getPostProjectsProjectGidProjectStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidProjectStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .project_statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidProjectStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidProjectStatusesMutationOptions<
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

export function getProjectTemplatesProjectTemplateGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_templates',
    '/project_templates/{project_template_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectTemplatesProjectTemplateGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectTemplatesProjectTemplateGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectTemplatesProjectTemplateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectTemplatesProjectTemplateGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectTemplatesProjectTemplateGidMutationKey() {
  return ['project_templates', '/project_templates/{project_template_gid}', 'DELETE'] as const
}

export function getDeleteProjectTemplatesProjectTemplateGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.project_templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.project_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectTemplatesProjectTemplateGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project_templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectTemplatesProjectTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.project_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project_templates>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectTemplatesProjectTemplateGidMutationOptions<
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

export function getProjectTemplatesQueryKey(
  options?: Parameters<typeof client.project_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_templates', '/project_templates', keyArgs] as const
}

export function getProjectTemplatesQueryOptions(
  options?: Parameters<typeof client.project_templates.get>[0],
) {
  return {
    queryKey: getProjectTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.project_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.project_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.project_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.project_templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.project_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.project_templates.get({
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

export function getTeamsTeamGidProjectTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/project_templates', toValue(params), keyArgs] as const
}

export function getTeamsTeamGidProjectTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamGidProjectTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .project_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamGidProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamGidProjectTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .project_templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationKey() {
  return [
    'project_templates',
    '/project_templates/{project_template_gid}/instantiateProject',
    'POST',
  ] as const
}

export function getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project_templates>['instantiateProject']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.project_templates>['instantiateProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project_templates(toValue(params))
        .instantiateProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectTemplatesProjectTemplateGidInstantiateProject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.project_templates>['instantiateProject']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.project_templates>['instantiateProject']['post']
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
    getPostProjectTemplatesProjectTemplateGidInstantiateProjectMutationOptions<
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

export function getProjectsProjectGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}', toValue(params), keyArgs] as const
}

export function getProjectsProjectGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGid<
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
          ReturnType<typeof getProjectsProjectGidQueryKey>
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
      queryKey: computed(() => getProjectsProjectGidQueryKey(params, clientOptions)),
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

export function getPutProjectsProjectGidMutationKey() {
  return ['projects', '/projects/{project_gid}', 'PUT'] as const
}

export function getPutProjectsProjectGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsProjectGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectGidMutationKey() {
  return ['projects', '/projects/{project_gid}', 'DELETE'] as const
}

export function getDeleteProjectsProjectGidMutationOptions<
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
    mutationKey: getDeleteProjectsProjectGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectGid<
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
  const mutationDefaults = getDeleteProjectsProjectGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostProjectsProjectGidDuplicateMutationKey() {
  return ['projects', '/projects/{project_gid}/duplicate', 'POST'] as const
}

export function getPostProjectsProjectGidDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidDuplicateMutationOptions<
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

export function getTasksTaskGidProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/projects', toValue(params), keyArgs] as const
}

export function getTasksTaskGidProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidProjectsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidProjectsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamGidProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/projects', toValue(params), keyArgs] as const
}

export function getTeamsTeamGidProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamGidProjectsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamGidProjectsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTeamsTeamGidProjectsMutationKey() {
  return ['teams', '/teams/{team_gid}/projects', 'POST'] as const
}

export function getPostTeamsTeamGidProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamGidProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(toValue(params)).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamGidProjectsMutationOptions<TError, TOnMutateResult>(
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

export function getWorkspacesWorkspaceGidProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/projects', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidProjectsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidProjectsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWorkspacesWorkspaceGidProjectsMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/projects', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidProjectsMutationOptions<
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

export function getWorkspacesWorkspaceGidProjectsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/projects/search',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidProjectsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidProjectsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .projects.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidProjectsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidProjectsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceGidProjectsSearchQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .projects.search.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidAddCustomFieldSettingMutationKey() {
  return ['projects', '/projects/{project_gid}/addCustomFieldSetting', 'POST'] as const
}

export function getPostProjectsProjectGidAddCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidAddCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .addCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>
    >['error'],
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
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['addCustomFieldSetting']['post']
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
  const mutationDefaults = getPostProjectsProjectGidAddCustomFieldSettingMutationOptions<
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

export function getPostProjectsProjectGidRemoveCustomFieldSettingMutationKey() {
  return ['projects', '/projects/{project_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function getPostProjectsProjectGidRemoveCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRemoveCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .removeCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
    >['error'],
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
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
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
  const mutationDefaults = getPostProjectsProjectGidRemoveCustomFieldSettingMutationOptions<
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

export function getProjectsProjectGidTaskCountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/task_counts', toValue(params), keyArgs] as const
}

export function getProjectsProjectGidTaskCountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidTaskCountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .task_counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidTaskCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectGidTaskCountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .task_counts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidAddMembersMutationKey() {
  return ['projects', '/projects/{project_gid}/addMembers', 'POST'] as const
}

export function getPostProjectsProjectGidAddMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidAddMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).addMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidAddMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidAddMembersMutationOptions<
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

export function getPostProjectsProjectGidRemoveMembersMutationKey() {
  return ['projects', '/projects/{project_gid}/removeMembers', 'POST'] as const
}

export function getPostProjectsProjectGidRemoveMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRemoveMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .removeMembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRemoveMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidRemoveMembersMutationOptions<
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

export function getPostProjectsProjectGidAddFollowersMutationKey() {
  return ['projects', '/projects/{project_gid}/addFollowers', 'POST'] as const
}

export function getPostProjectsProjectGidAddFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidAddFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .addFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidAddFollowersMutationOptions<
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

export function getPostProjectsProjectGidRemoveFollowersMutationKey() {
  return ['projects', '/projects/{project_gid}/removeFollowers', 'POST'] as const
}

export function getPostProjectsProjectGidRemoveFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRemoveFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .removeFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidRemoveFollowersMutationOptions<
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

export function getPostProjectsProjectGidSaveAsTemplateMutationKey() {
  return ['projects', '/projects/{project_gid}/saveAsTemplate', 'POST'] as const
}

export function getPostProjectsProjectGidSaveAsTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidSaveAsTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .saveAsTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidSaveAsTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidSaveAsTemplateMutationOptions<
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

export function getPostProjectsProjectGidRollupMutationKey() {
  return ['projects', '/projects/{project_gid}/rollup', 'POST'] as const
}

export function getPostProjectsProjectGidRollupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidRollupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).rollup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidRollup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidRollupMutationOptions<TError, TOnMutateResult>(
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

export function getRatesQueryKey(options?: Parameters<typeof client.rates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rates', '/rates', keyArgs] as const
}

export function getRatesQueryOptions(options?: Parameters<typeof client.rates.get>[0]) {
  return {
    queryKey: getRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRates<
  TData = Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
          ReturnType<typeof getRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rates.get({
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

export function getPostRatesMutationKey() {
  return ['rates', '/rates', 'POST'] as const
}

export function getPostRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rates.post>[0]
      options?: Parameters<typeof client.rates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRates<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rates.post>[0]
            options?: Parameters<typeof client.rates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRatesRateGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>,
  options?: Parameters<ReturnType<typeof client.rates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rates', '/rates/{rate_gid}', toValue(params), keyArgs] as const
}

export function getRatesRateGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>,
  options?: Parameters<ReturnType<typeof client.rates>['get']>[0],
) {
  return {
    queryKey: computed(() => getRatesRateGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRatesRateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRatesRateGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRatesRateGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRatesRateGidMutationKey() {
  return ['rates', '/rates/{rate_gid}', 'PUT'] as const
}

export function getPutRatesRateGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.rates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRatesRateGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.rates>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRatesRateGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRatesRateGidMutationKey() {
  return ['rates', '/rates/{rate_gid}', 'DELETE'] as const
}

export function getDeleteRatesRateGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRatesRateGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rates>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRatesRateGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReactionsQueryKey(options: Parameters<typeof client.reactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reactions', '/reactions', keyArgs] as const
}

export function getReactionsQueryOptions(options: Parameters<typeof client.reactions.get>[0]) {
  return {
    queryKey: getReactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReactions<
  TData = Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
          ReturnType<typeof getReactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reactions.get({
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

export function getTablesTableGidRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/records', toValue(params), keyArgs] as const
}

export function getTablesTableGidRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesTableGidRecordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tables(toValue(params))
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTablesTableGidRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesTableGidRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesTableGidRecordsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tables(toValue(params))
          .records.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidRecordsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/records/search',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidRecordsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidRecordsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .records.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidRecordsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidRecordsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceGidRecordsSearchQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .records.search.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRecordsMutationKey() {
  return ['records', '/records', 'POST'] as const
}

export function getPostRecordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.records.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.records.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.records.post>[0]
      options?: Parameters<typeof client.records.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.records.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.records.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.records.post>[0]
            options?: Parameters<typeof client.records.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecordsRecordGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records/{record_gid}', toValue(params), keyArgs] as const
}

export function getRecordsRecordGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecordsRecordGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .records(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecordsRecordGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordsRecordGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecordsRecordGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .records(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRecordsRecordGidMutationKey() {
  return ['records', '/records/{record_gid}', 'PUT'] as const
}

export function getPutRecordsRecordGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.records>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.records>['put']>[0]
      options?: Parameters<ReturnType<typeof client.records>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecordsRecordGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.records(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.records>['put']>[0]
            options?: Parameters<ReturnType<typeof client.records>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecordsRecordGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRecordsRecordGidMutationKey() {
  return ['records', '/records/{record_gid}', 'DELETE'] as const
}

export function getDeleteRecordsRecordGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.records>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.records>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecordsRecordGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.records(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.records>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.records>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecordsRecordGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesQueryKey(options: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function getRolesQueryOptions(options: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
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

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesRoleGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{role_gid}', toValue(params), keyArgs] as const
}

export function getRolesRoleGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getRolesRoleGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRolesRoleGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRolesRoleGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesRoleGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRolesRoleGidMutationKey() {
  return ['roles', '/roles/{role_gid}', 'PUT'] as const
}

export function getPutRolesRoleGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRolesRoleGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRolesRoleGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRolesRoleGidMutationKey() {
  return ['roles', '/roles/{role_gid}', 'DELETE'] as const
}

export function getDeleteRolesRoleGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesRoleGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesRoleGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRuleTriggersRuleTriggerGidRunMutationKey() {
  return ['rule_triggers', '/rule_triggers/{rule_trigger_gid}/run', 'POST'] as const
}

export function getPostRuleTriggersRuleTriggerGidRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rule_triggers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRuleTriggersRuleTriggerGidRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rule_triggers(toValue(params)).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRuleTriggersRuleTriggerGidRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_triggers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRuleTriggersRuleTriggerGidRunMutationOptions<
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

export function getSectionsSectionGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{section_gid}', toValue(params), keyArgs] as const
}

export function getSectionsSectionGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsSectionGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsSectionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsSectionGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsSectionGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSectionsSectionGidMutationKey() {
  return ['sections', '/sections/{section_gid}', 'PUT'] as const
}

export function getPutSectionsSectionGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSectionsSectionGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sections(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSectionsSectionGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sections>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSectionsSectionGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSectionsSectionGidMutationKey() {
  return ['sections', '/sections/{section_gid}', 'DELETE'] as const
}

export function getDeleteSectionsSectionGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSectionsSectionGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSectionsSectionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSectionsSectionGidMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectGidSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/sections', toValue(params), keyArgs] as const
}

export function getProjectsProjectGidSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidSectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectGidSectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectGidSectionsMutationKey() {
  return ['projects', '/projects/{project_gid}/sections', 'POST'] as const
}

export function getPostProjectsProjectGidSectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidSectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).sections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectGidSectionsMutationOptions<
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

export function getPostSectionsSectionGidAddTaskMutationKey() {
  return ['sections', '/sections/{section_gid}/addTask', 'POST'] as const
}

export function getPostSectionsSectionGidAddTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSectionsSectionGidAddTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sections(toValue(params)).addTask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSectionsSectionGidAddTask<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSectionsSectionGidAddTaskMutationOptions<TError, TOnMutateResult>(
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

export function getPostProjectsProjectGidSectionsInsertMutationKey() {
  return ['projects', '/projects/{project_gid}/sections/insert', 'POST'] as const
}

export function getPostProjectsProjectGidSectionsInsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectGidSectionsInsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .sections.insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectGidSectionsInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['sections']['insert']['post']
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
  const mutationDefaults = getPostProjectsProjectGidSectionsInsertMutationOptions<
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

export function getStatusUpdatesStatusUpdateGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.status_updates>[0]>,
  options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'status_updates',
    '/status_updates/{status_update_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getStatusUpdatesStatusUpdateGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.status_updates>[0]>,
  options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatusUpdatesStatusUpdateGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .status_updates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatusUpdatesStatusUpdateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.status_updates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatusUpdatesStatusUpdateGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatusUpdatesStatusUpdateGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .status_updates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteStatusUpdatesStatusUpdateGidMutationKey() {
  return ['status_updates', '/status_updates/{status_update_gid}', 'DELETE'] as const
}

export function getDeleteStatusUpdatesStatusUpdateGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.status_updates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStatusUpdatesStatusUpdateGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status_updates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStatusUpdatesStatusUpdateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.status_updates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStatusUpdatesStatusUpdateGidMutationOptions<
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

export function getStatusUpdatesQueryKey(options: Parameters<typeof client.status_updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status_updates', '/status_updates', keyArgs] as const
}

export function getStatusUpdatesQueryOptions(
  options: Parameters<typeof client.status_updates.get>[0],
) {
  return {
    queryKey: getStatusUpdatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status_updates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.status_updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusUpdatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status_updates.get({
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

export function getPostStatusUpdatesMutationKey() {
  return ['status_updates', '/status_updates', 'POST'] as const
}

export function getPostStatusUpdatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.status_updates.post>[0]
      options?: Parameters<typeof client.status_updates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatusUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status_updates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatusUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.status_updates.post>[0]
            options?: Parameters<typeof client.status_updates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatusUpdatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoriesStoryGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>,
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stories', '/stories/{story_gid}', toValue(params), keyArgs] as const
}

export function getStoriesStoryGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>,
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  return {
    queryKey: computed(() => getStoriesStoryGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStoriesStoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStoriesStoryGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStoriesStoryGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutStoriesStoryGidMutationKey() {
  return ['stories', '/stories/{story_gid}', 'PUT'] as const
}

export function getPutStoriesStoryGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStoriesStoryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStoriesStoryGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoriesStoryGidMutationKey() {
  return ['stories', '/stories/{story_gid}', 'DELETE'] as const
}

export function getDeleteStoriesStoryGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoriesStoryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStoriesStoryGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskGidStoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/stories', toValue(params), keyArgs] as const
}

export function getTasksTaskGidStoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidStoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidStoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidStoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .stories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTasksTaskGidStoriesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/stories', 'POST'] as const
}

export function getPostTasksTaskGidStoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidStoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).stories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidStoriesMutationOptions<TError, TOnMutateResult>(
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

export function getRecordsRecordGidStoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records/{record_gid}/stories', toValue(params), keyArgs] as const
}

export function getRecordsRecordGidStoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecordsRecordGidStoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .records(toValue(params))
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecordsRecordGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordsRecordGidStoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecordsRecordGidStoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .records(toValue(params))
          .stories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRecordsRecordGidStoriesMutationKey() {
  return ['records', '/records/{record_gid}/stories', 'POST'] as const
}

export function getPostRecordsRecordGidStoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.records>['stories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.records>['stories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecordsRecordGidStoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.records(toValue(params)).stories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecordsRecordGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.records>['stories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.records>['stories']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecordsRecordGidStoriesMutationOptions<TError, TOnMutateResult>(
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

export function getGoalsGoalGidStoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/stories', toValue(params), keyArgs] as const
}

export function getGoalsGoalGidStoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0],
) {
  return {
    queryKey: computed(() => getGoalsGoalGidStoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .goals(toValue(params))
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGoalsGoalGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoalsGoalGidStoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGoalsGoalGidStoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .goals(toValue(params))
          .stories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGoalsGoalGidStoriesMutationKey() {
  return ['goals', '/goals/{goal_gid}/stories', 'POST'] as const
}

export function getPostGoalsGoalGidStoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.goals>['stories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.goals>['stories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGoalsGoalGidStoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.goals(toValue(params)).stories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGoalsGoalGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.goals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.goals>['stories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['stories']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGoalsGoalGidStoriesMutationOptions<TError, TOnMutateResult>(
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

export function getWorkspacesWorkspaceGidTablesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tables', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidTablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidTablesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidTables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidTablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidTablesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .tables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTablesMutationKey() {
  return ['tables', '/tables', 'POST'] as const
}

export function getPostTablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tables.post>[0]
      options?: Parameters<typeof client.tables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTables<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tables.post>[0]
            options?: Parameters<typeof client.tables.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTablesTableGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}', toValue(params), keyArgs] as const
}

export function getTablesTableGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesTableGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTablesTableGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesTableGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesTableGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTablesTableGidMutationKey() {
  return ['tables', '/tables/{table_gid}', 'PUT'] as const
}

export function getPutTablesTableGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tables>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTablesTableGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tables>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tables>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTablesTableGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTablesTableGidMutationKey() {
  return ['tables', '/tables/{table_gid}', 'DELETE'] as const
}

export function getDeleteTablesTableGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTablesTableGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTablesTableGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTablesTableGidAddCustomFieldSettingMutationKey() {
  return ['tables', '/tables/{table_gid}/addCustomFieldSetting', 'POST'] as const
}

export function getPostTablesTableGidAddCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesTableGidAddCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tables(toValue(params))
        .addCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTablesTableGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tables>['addCustomFieldSetting']['post']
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
  const mutationDefaults = getPostTablesTableGidAddCustomFieldSettingMutationOptions<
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

export function getPostTablesTableGidRemoveCustomFieldSettingMutationKey() {
  return ['tables', '/tables/{table_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function getPostTablesTableGidRemoveCustomFieldSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesTableGidRemoveCustomFieldSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tables(toValue(params))
        .removeCustomFieldSetting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTablesTableGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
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
  const mutationDefaults = getPostTablesTableGidRemoveCustomFieldSettingMutationOptions<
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

export function getTablesTableGidGetCustomFieldSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/getCustomFieldSettings', toValue(params), keyArgs] as const
}

export function getTablesTableGidGetCustomFieldSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesTableGidGetCustomFieldSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tables(toValue(params))
        .getCustomFieldSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTablesTableGidGetCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesTableGidGetCustomFieldSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTablesTableGidGetCustomFieldSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tables(toValue(params))
          .getCustomFieldSettings.get({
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

export function getTablesTableGidCustomFieldSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/custom_field_settings', toValue(params), keyArgs] as const
}

export function getTablesTableGidCustomFieldSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTablesTableGidCustomFieldSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tables(toValue(params))
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTablesTableGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTablesTableGidCustomFieldSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTablesTableGidCustomFieldSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tables(toValue(params))
          .custom_field_settings.get({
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

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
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
      queryKey: getTagsQueryKey(clientOptions),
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

export function getTagsTagGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag_gid}', toValue(params), keyArgs] as const
}

export function getTagsTagGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTagGid<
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
          ReturnType<typeof getTagsTagGidQueryKey>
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
      queryKey: computed(() => getTagsTagGidQueryKey(params, clientOptions)),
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

export function getPutTagsTagGidMutationKey() {
  return ['tags', '/tags/{tag_gid}', 'PUT'] as const
}

export function getPutTagsTagGidMutationOptions<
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
    mutationKey: getPutTagsTagGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsTagGid<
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
  const mutationDefaults = getPutTagsTagGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagsTagGidMutationKey() {
  return ['tags', '/tags/{tag_gid}', 'DELETE'] as const
}

export function getDeleteTagsTagGidMutationOptions<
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
    mutationKey: getDeleteTagsTagGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagGid<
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
  const mutationDefaults = getDeleteTagsTagGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskGidTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/tags', toValue(params), keyArgs] as const
}

export function getTasksTaskGidTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tags', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWorkspacesWorkspaceGidTagsMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/tags', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidTagsMutationOptions<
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

export function getTaskTemplatesQueryKey(
  options?: Parameters<typeof client.task_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_templates', '/task_templates', keyArgs] as const
}

export function getTaskTemplatesQueryOptions(
  options?: Parameters<typeof client.task_templates.get>[0],
) {
  return {
    queryKey: getTaskTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.task_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaskTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTaskTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaskTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.task_templates.get({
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

export function getTaskTemplatesTaskTemplateGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'task_templates',
    '/task_templates/{task_template_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTaskTemplatesTaskTemplateGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaskTemplatesTaskTemplateGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .task_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTaskTemplatesTaskTemplateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskTemplatesTaskTemplateGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaskTemplatesTaskTemplateGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .task_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTaskTemplatesTaskTemplateGidMutationKey() {
  return ['task_templates', '/task_templates/{task_template_gid}', 'DELETE'] as const
}

export function getDeleteTaskTemplatesTaskTemplateGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.task_templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.task_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTaskTemplatesTaskTemplateGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTaskTemplatesTaskTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.task_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.task_templates>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTaskTemplatesTaskTemplateGidMutationOptions<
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

export function getPostTaskTemplatesTaskTemplateGidInstantiateTaskMutationKey() {
  return ['task_templates', '/task_templates/{task_template_gid}/instantiateTask', 'POST'] as const
}

export function getPostTaskTemplatesTaskTemplateGidInstantiateTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[0]
      options?: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskTemplatesTaskTemplateGidInstantiateTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .task_templates(toValue(params))
        .instantiateTask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskTemplatesTaskTemplateGidInstantiateTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.task_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.task_templates>['instantiateTask']['post']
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
  const mutationDefaults = getPostTaskTemplatesTaskTemplateGidInstantiateTaskMutationOptions<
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

export function getPostTasksMutationKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function getPostTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tasks.post>[0]
            options?: Parameters<typeof client.tasks.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}', toValue(params), keyArgs] as const
}

export function getTasksTaskGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGid<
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
          ReturnType<typeof getTasksTaskGidQueryKey>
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
      queryKey: computed(() => getTasksTaskGidQueryKey(params, clientOptions)),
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

export function getPutTasksTaskGidMutationKey() {
  return ['tasks', '/tasks/{task_gid}', 'PUT'] as const
}

export function getPutTasksTaskGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTasksTaskGidMutationKey() {
  return ['tasks', '/tasks/{task_gid}', 'DELETE'] as const
}

export function getDeleteTasksTaskGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidDuplicateMutationKey() {
  return ['tasks', '/tasks/{task_gid}/duplicate', 'POST'] as const
}

export function getPostTasksTaskGidDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectGidTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/tasks', toValue(params), keyArgs] as const
}

export function getProjectsProjectGidTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectGidTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectGidTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectGidTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsSectionGidTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{section_gid}/tasks', toValue(params), keyArgs] as const
}

export function getSectionsSectionGidTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsSectionGidTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsSectionGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsSectionGidTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsSectionGidTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsTagGidTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag_gid}/tasks', toValue(params), keyArgs] as const
}

export function getTagsTagGidTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagGidTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTagGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagGidTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagGidTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserTaskListsUserTaskListGidTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user_task_lists>[0]>,
  options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user_task_lists',
    '/user_task_lists/{user_task_list_gid}/tasks',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserTaskListsUserTaskListGidTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user_task_lists>[0]>,
  options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserTaskListsUserTaskListGidTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user_task_lists(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserTaskListsUserTaskListGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user_task_lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserTaskListsUserTaskListGidTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user_task_lists(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTasksTaskGidSubtasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/subtasks', toValue(params), keyArgs] as const
}

export function getTasksTaskGidSubtasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidSubtasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .subtasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidSubtasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidSubtasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .subtasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTasksTaskGidSubtasksMutationKey() {
  return ['tasks', '/tasks/{task_gid}/subtasks', 'POST'] as const
}

export function getPostTasksTaskGidSubtasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidSubtasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).subtasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidSubtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidSubtasksMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidSetParentMutationKey() {
  return ['tasks', '/tasks/{task_gid}/setParent', 'POST'] as const
}

export function getPostTasksTaskGidSetParentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidSetParentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).setParent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidSetParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidSetParentMutationOptions<TError, TOnMutateResult>(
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

export function getTasksTaskGidDependenciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/dependencies', toValue(params), keyArgs] as const
}

export function getTasksTaskGidDependenciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidDependenciesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidDependenciesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .dependencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTasksTaskGidAddDependenciesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addDependencies', 'POST'] as const
}

export function getPostTasksTaskGidAddDependenciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .addDependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddDependenciesMutationOptions<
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

export function getPostTasksTaskGidRemoveDependenciesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeDependencies', 'POST'] as const
}

export function getPostTasksTaskGidRemoveDependenciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .removeDependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveDependenciesMutationOptions<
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

export function getTasksTaskGidDependentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/dependents', toValue(params), keyArgs] as const
}

export function getTasksTaskGidDependentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidDependentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidDependents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidDependentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidDependentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .dependents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTasksTaskGidAddDependentsMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addDependents', 'POST'] as const
}

export function getPostTasksTaskGidAddDependentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddDependentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).addDependents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddDependentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidRemoveDependentsMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeDependents', 'POST'] as const
}

export function getPostTasksTaskGidRemoveDependentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveDependentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .removeDependents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveDependentsMutationOptions<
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

export function getPostTasksTaskGidAddProjectMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addProject', 'POST'] as const
}

export function getPostTasksTaskGidAddProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).addProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddProjectMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidRemoveProjectMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeProject', 'POST'] as const
}

export function getPostTasksTaskGidRemoveProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).removeProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveProjectMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidAddTagMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addTag', 'POST'] as const
}

export function getPostTasksTaskGidAddTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).addTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddTagMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksTaskGidRemoveTagMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeTag', 'POST'] as const
}

export function getPostTasksTaskGidRemoveTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).removeTag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveTagMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidAddFollowersMutationKey() {
  return ['tasks', '/tasks/{task_gid}/addFollowers', 'POST'] as const
}

export function getPostTasksTaskGidAddFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidAddFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).addFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidAddFollowersMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksTaskGidRemoveFollowersMutationKey() {
  return ['tasks', '/tasks/{task_gid}/removeFollowers', 'POST'] as const
}

export function getPostTasksTaskGidRemoveFollowersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRemoveFollowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .removeFollowers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRemoveFollowersMutationOptions<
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

export function getPostTasksTaskGidRollupMutationKey() {
  return ['tasks', '/tasks/{task_gid}/rollup', 'POST'] as const
}

export function getPostTasksTaskGidRollupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidRollupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).rollup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidRollup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskGidRollupMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0]
  >,
) {
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/tasks/custom_id/{custom_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .tasks.custom_id(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidTasksCustomIdCustomId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .tasks.custom_id(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTasksSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/tasks/search',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidTasksSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidTasksSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .tasks.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidTasksSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidTasksSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .tasks.search.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamMembershipsTeamMembershipGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'team_memberships',
    '/team_memberships/{team_membership_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTeamMembershipsTeamMembershipGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamMembershipsTeamMembershipGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team_memberships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamMembershipsTeamMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamMembershipsTeamMembershipGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team_memberships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamMembershipsQueryKey(
  options?: Parameters<typeof client.team_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team_memberships', '/team_memberships', keyArgs] as const
}

export function getTeamMembershipsQueryOptions(
  options?: Parameters<typeof client.team_memberships.get>[0],
) {
  return {
    queryKey: getTeamMembershipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamMembershipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team_memberships.get({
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

export function getTeamsTeamGidTeamMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/team_memberships', toValue(params), keyArgs] as const
}

export function getTeamsTeamGidTeamMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamGidTeamMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .team_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamGidTeamMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .team_memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserGidTeamMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/team_memberships', toValue(params), keyArgs] as const
}

export function getUsersUserGidTeamMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidTeamMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .team_memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserGidTeamMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .team_memberships.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTeamsMutationKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function getPostTeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsTeamGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}', toValue(params), keyArgs] as const
}

export function getTeamsTeamGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTeamsTeamGidMutationKey() {
  return ['teams', '/teams/{team_gid}', 'PUT'] as const
}

export function getPutTeamsTeamGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsTeamGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsTeamGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/teams', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidTeamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidTeamsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserGidTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/teams', toValue(params), keyArgs] as const
}

export function getUsersUserGidTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidTeamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserGidTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserGidTeamsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTeamsTeamGidAddUserMutationKey() {
  return ['teams', '/teams/{team_gid}/addUser', 'POST'] as const
}

export function getPostTeamsTeamGidAddUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamGidAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(toValue(params)).addUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamGidAddUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamGidAddUserMutationOptions<TError, TOnMutateResult>(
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

export function getPostTeamsTeamGidRemoveUserMutationKey() {
  return ['teams', '/teams/{team_gid}/removeUser', 'POST'] as const
}

export function getPostTeamsTeamGidRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamGidRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(toValue(params)).removeUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamGidRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamGidRemoveUserMutationOptions<TError, TOnMutateResult>(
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

export function getTimePeriodsTimePeriodGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.time_periods>[0]>,
  options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods/{time_period_gid}', toValue(params), keyArgs] as const
}

export function getTimePeriodsTimePeriodGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.time_periods>[0]>,
  options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0],
) {
  return {
    queryKey: computed(() => getTimePeriodsTimePeriodGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .time_periods(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimePeriodsTimePeriodGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_periods>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTimePeriodsTimePeriodGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .time_periods(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimePeriodsQueryKey(options: Parameters<typeof client.time_periods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods', keyArgs] as const
}

export function getTimePeriodsQueryOptions(options: Parameters<typeof client.time_periods.get>[0]) {
  return {
    queryKey: getTimePeriodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.time_periods.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimePeriods<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
          ReturnType<typeof getTimePeriodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_periods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimePeriodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.time_periods.get({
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

export function getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTimeTrackingCategoriesTimeTrackingCategoryGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .time_tracking_categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimeTrackingCategoriesTimeTrackingCategoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .time_tracking_categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTimeTrackingCategoriesTimeTrackingCategoryGidMutationKey() {
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}',
    'PUT',
  ] as const
}

export function getPutTimeTrackingCategoriesTimeTrackingCategoryGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimeTrackingCategoriesTimeTrackingCategoryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .time_tracking_categories(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTimeTrackingCategoriesTimeTrackingCategoryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTimeTrackingCategoriesTimeTrackingCategoryGidMutationOptions<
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

export function getDeleteTimeTrackingCategoriesTimeTrackingCategoryGidMutationKey() {
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}',
    'DELETE',
  ] as const
}

export function getDeleteTimeTrackingCategoriesTimeTrackingCategoryGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimeTrackingCategoriesTimeTrackingCategoryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .time_tracking_categories(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimeTrackingCategoriesTimeTrackingCategoryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTimeTrackingCategoriesTimeTrackingCategoryGidMutationOptions<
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

export function getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}/time_tracking_entries',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .time_tracking_categories(toValue(params))
        .time_tracking_entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .time_tracking_categories(toValue(params))
          .time_tracking_entries.get({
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

export function getTimeTrackingCategoriesQueryKey(
  options: Parameters<typeof client.time_tracking_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_tracking_categories', '/time_tracking_categories', keyArgs] as const
}

export function getTimeTrackingCategoriesQueryOptions(
  options: Parameters<typeof client.time_tracking_categories.get>[0],
) {
  return {
    queryKey: getTimeTrackingCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.time_tracking_categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimeTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimeTrackingCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_tracking_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimeTrackingCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.time_tracking_categories.get({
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

export function getPostTimeTrackingCategoriesMutationKey() {
  return ['time_tracking_categories', '/time_tracking_categories', 'POST'] as const
}

export function getPostTimeTrackingCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.time_tracking_categories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.time_tracking_categories.post>[0]
      options?: Parameters<typeof client.time_tracking_categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeTrackingCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_tracking_categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimeTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.time_tracking_categories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.time_tracking_categories.post>[0]
            options?: Parameters<typeof client.time_tracking_categories.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimeTrackingCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskGidTimeTrackingEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/time_tracking_entries', toValue(params), keyArgs] as const
}

export function getTasksTaskGidTimeTrackingEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskGidTimeTrackingEntriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .time_tracking_entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskGidTimeTrackingEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskGidTimeTrackingEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskGidTimeTrackingEntriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .time_tracking_entries.get({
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

export function getPostTasksTaskGidTimeTrackingEntriesMutationKey() {
  return ['tasks', '/tasks/{task_gid}/time_tracking_entries', 'POST'] as const
}

export function getPostTasksTaskGidTimeTrackingEntriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskGidTimeTrackingEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .time_tracking_entries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskGidTimeTrackingEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tasks>['time_tracking_entries']['post']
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
  const mutationDefaults = getPostTasksTaskGidTimeTrackingEntriesMutationOptions<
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

export function getTimeTrackingEntriesTimeTrackingEntryGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'time_tracking_entries',
    '/time_tracking_entries/{time_tracking_entry_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTimeTrackingEntriesTimeTrackingEntryGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>,
  options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0],
) {
  return {
    queryKey: computed(() => getTimeTrackingEntriesTimeTrackingEntryGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .time_tracking_entries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimeTrackingEntriesTimeTrackingEntryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimeTrackingEntriesTimeTrackingEntryGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTimeTrackingEntriesTimeTrackingEntryGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .time_tracking_entries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTimeTrackingEntriesTimeTrackingEntryGidMutationKey() {
  return [
    'time_tracking_entries',
    '/time_tracking_entries/{time_tracking_entry_gid}',
    'PUT',
  ] as const
}

export function getPutTimeTrackingEntriesTimeTrackingEntryGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimeTrackingEntriesTimeTrackingEntryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_tracking_entries(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTimeTrackingEntriesTimeTrackingEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTimeTrackingEntriesTimeTrackingEntryGidMutationOptions<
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

export function getDeleteTimeTrackingEntriesTimeTrackingEntryGidMutationKey() {
  return [
    'time_tracking_entries',
    '/time_tracking_entries/{time_tracking_entry_gid}',
    'DELETE',
  ] as const
}

export function getDeleteTimeTrackingEntriesTimeTrackingEntryGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimeTrackingEntriesTimeTrackingEntryGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .time_tracking_entries(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimeTrackingEntriesTimeTrackingEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.time_tracking_entries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTimeTrackingEntriesTimeTrackingEntryGidMutationOptions<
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

export function getTimeTrackingEntriesQueryKey(
  options?: Parameters<typeof client.time_tracking_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_tracking_entries', '/time_tracking_entries', keyArgs] as const
}

export function getTimeTrackingEntriesQueryOptions(
  options?: Parameters<typeof client.time_tracking_entries.get>[0],
) {
  return {
    queryKey: getTimeTrackingEntriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.time_tracking_entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimeTrackingEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimeTrackingEntriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_tracking_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimeTrackingEntriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.time_tracking_entries.get({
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

export function getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.timesheet_approval_statuses>[0]>,
  options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'timesheet_approval_statuses',
    '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.timesheet_approval_statuses>[0]>,
  options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .timesheet_approval_statuses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimesheetApprovalStatusesTimesheetApprovalStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.timesheet_approval_statuses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .timesheet_approval_statuses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTimesheetApprovalStatusesTimesheetApprovalStatusGidMutationKey() {
  return [
    'timesheet_approval_statuses',
    '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
    'PUT',
  ] as const
}

export function getPutTimesheetApprovalStatusesTimesheetApprovalStatusGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.timesheet_approval_statuses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimesheetApprovalStatusesTimesheetApprovalStatusGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .timesheet_approval_statuses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTimesheetApprovalStatusesTimesheetApprovalStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.timesheet_approval_statuses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTimesheetApprovalStatusesTimesheetApprovalStatusGidMutationOptions<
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

export function getTimesheetApprovalStatusesQueryKey(
  options: Parameters<typeof client.timesheet_approval_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timesheet_approval_statuses', '/timesheet_approval_statuses', keyArgs] as const
}

export function getTimesheetApprovalStatusesQueryOptions(
  options: Parameters<typeof client.timesheet_approval_statuses.get>[0],
) {
  return {
    queryKey: getTimesheetApprovalStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timesheet_approval_statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimesheetApprovalStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimesheetApprovalStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timesheet_approval_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimesheetApprovalStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timesheet_approval_statuses.get({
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

export function getPostTimesheetApprovalStatusesMutationKey() {
  return ['timesheet_approval_statuses', '/timesheet_approval_statuses', 'POST'] as const
}

export function getPostTimesheetApprovalStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.timesheet_approval_statuses.post>[0]
      options?: Parameters<typeof client.timesheet_approval_statuses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetApprovalStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.timesheet_approval_statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetApprovalStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.timesheet_approval_statuses.post>[0]
            options?: Parameters<typeof client.timesheet_approval_statuses.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetApprovalStatusesMutationOptions<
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

export function getWorkspacesWorkspaceGidTypeaheadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/typeahead', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidTypeaheadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidTypeaheadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .typeahead.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidTypeahead<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidTypeaheadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .typeahead.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserTaskListsUserTaskListGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user_task_lists>[0]>,
  options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user_task_lists',
    '/user_task_lists/{user_task_list_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserTaskListsUserTaskListGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user_task_lists>[0]>,
  options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserTaskListsUserTaskListGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user_task_lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserTaskListsUserTaskListGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user_task_lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserTaskListsUserTaskListGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user_task_lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserGidUserTaskListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/user_task_list', toValue(params), keyArgs] as const
}

export function getUsersUserGidUserTaskListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidUserTaskListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .user_task_list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGidUserTaskList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserGidUserTaskListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .user_task_list.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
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
      queryKey: getUsersQueryKey(clientOptions),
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

export function getUsersUserGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}', toValue(params), keyArgs] as const
}

export function getUsersUserGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGid<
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
          ReturnType<typeof getUsersUserGidQueryKey>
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
      queryKey: computed(() => getUsersUserGidQueryKey(params, clientOptions)),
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

export function getPutUsersUserGidMutationKey() {
  return ['users', '/users/{user_gid}', 'PUT'] as const
}

export function getPutUsersUserGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserGidFavoritesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/favorites', toValue(params), keyArgs] as const
}

export function getUsersUserGidFavoritesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidFavoritesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .favorites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGidFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserGidFavoritesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserGidFavoritesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .favorites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamGidUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/users', toValue(params), keyArgs] as const
}

export function getTeamsTeamGidUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamGidUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamGidUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamGidUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/users', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidUsersUserGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workspaces>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/users/{user_gid}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidUsersUserGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workspaces>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWorkspacesWorkspaceGidUsersUserGidQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidUsersUserGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workspaces>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidUsersUserGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceGidUsersUserGidQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceGidUsersUserGidMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/users/{user_gid}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceGidUsersUserGidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workspaces>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceGidUsersUserGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .users(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceGidUsersUserGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workspaces>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['users']>['put']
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
  const mutationDefaults = getPutWorkspacesWorkspaceGidUsersUserGidMutationOptions<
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

export function getWebhooksQueryKey(options: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions(options: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function getWebhooksWebhookGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhook_gid}', toValue(params), keyArgs] as const
}

export function getWebhooksWebhookGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookGid<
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
          ReturnType<typeof getWebhooksWebhookGidQueryKey>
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
      queryKey: computed(() => getWebhooksWebhookGidQueryKey(params, clientOptions)),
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

export function getPutWebhooksWebhookGidMutationKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'PUT'] as const
}

export function getPutWebhooksWebhookGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksWebhookGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksWebhookGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksWebhookGidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookGidMutationKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookGidMutationOptions<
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
    mutationKey: getDeleteWebhooksWebhookGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookGid<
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
  const mutationDefaults = getDeleteWebhooksWebhookGidMutationOptions<TError, TOnMutateResult>(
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

export function getWorkspaceMembershipsWorkspaceMembershipGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspace_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspace_memberships',
    '/workspace_memberships/{workspace_membership_gid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspace_memberships>[0]>,
  options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWorkspaceMembershipsWorkspaceMembershipGidQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspace_memberships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspaceMembershipsWorkspaceMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspace_memberships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspaceMembershipsWorkspaceMembershipGidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspace_memberships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserGidWorkspaceMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/workspace_memberships', toValue(params), keyArgs] as const
}

export function getUsersUserGidWorkspaceMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserGidWorkspaceMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .workspace_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserGidWorkspaceMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .workspace_memberships.get({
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

export function getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/workspace_memberships',
    toValue(params),
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .workspace_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .workspace_memberships.get({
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

export function getWorkspacesQueryKey(options?: Parameters<typeof client.workspaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces', keyArgs] as const
}

export function getWorkspacesQueryOptions(options?: Parameters<typeof client.workspaces.get>[0]) {
  return {
    queryKey: getWorkspacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          ReturnType<typeof getWorkspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWorkspacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.workspaces.get({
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

export function getWorkspacesWorkspaceGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}', toValue(params), keyArgs] as const
}

export function getWorkspacesWorkspaceGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceGidMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWorkspacesWorkspaceGidMutationOptions<TError, TOnMutateResult>(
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

export function getPostWorkspacesWorkspaceGidAddUserMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/addUser', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidAddUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(toValue(params)).addUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidAddUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidAddUserMutationOptions<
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

export function getPostWorkspacesWorkspaceGidRemoveUserMutationKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/removeUser', 'POST'] as const
}

export function getPostWorkspacesWorkspaceGidRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesWorkspaceGidRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .removeUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspacesWorkspaceGidRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesWorkspaceGidRemoveUserMutationOptions<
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

export function getWorkspacesWorkspaceGidEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
) {
  return ['workspaces', '/workspaces/{workspace_gid}/events', toValue(params)] as const
}

export function getWorkspacesWorkspaceGidEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.workspaces>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkspacesWorkspaceGidEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workspaces(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkspacesWorkspaceGidEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkspacesWorkspaceGidEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkspacesWorkspaceGidEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workspaces(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
