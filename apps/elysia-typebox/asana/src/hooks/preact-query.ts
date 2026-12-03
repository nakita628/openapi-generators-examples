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

export function getAccessRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.get>>['error'], null>,
>(options: Parameters<typeof client.access_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccessRequestsQueryKey>
  >({
    queryKey: getAccessRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.access_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessRequests<
  TData = Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccessRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.access_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccessRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccessRequests<
  TData = Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccessRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.access_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccessRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.access_requests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.access_requests.post>[0]
          options?: Parameters<typeof client.access_requests.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.access_requests>[0]) {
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
      const { data, error } = await client.access_requests(params).approve.post(body, options)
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
  params: Parameters<typeof client.access_requests>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.access_requests>[0]) {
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
      const { data, error } = await client.access_requests(params).reject.post(body, options)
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
  params: Parameters<typeof client.access_requests>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/agents', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidAgentsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidAgentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .agents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAgentsQueryKey>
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
      ...getWorkspacesWorkspaceGidAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAgentsAgentGidQueryKey(
  params: Parameters<typeof client.agents>[0],
  options?: Parameters<ReturnType<typeof client.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/{agent_gid}', params, keyArgs] as const
}

export function getAgentsAgentGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agents>[0],
  options?: Parameters<ReturnType<typeof client.agents>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAgentsAgentGidQueryKey>
  >({
    queryKey: getAgentsAgentGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentsAgentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsAgentGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgentsAgentGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgentsAgentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsAgentGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgentsAgentGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidAiStudioRunsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/ai_studio/runs', params] as const
}

export function getWorkspacesWorkspaceGidAiStudioRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidAiStudioRunsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidAiStudioRunsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .ai_studio.runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAiStudioRunsQueryKey>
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
      ...getWorkspacesWorkspaceGidAiStudioRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidAiStudioRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAiStudioRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidAiStudioRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidAiStudioSeatsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/ai_studio/seats', params] as const
}

export function getWorkspacesWorkspaceGidAiStudioSeatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidAiStudioSeatsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidAiStudioSeatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .ai_studio.seats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAiStudioSeatsQueryKey>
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
      ...getWorkspacesWorkspaceGidAiStudioSeatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidAiStudioSeats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAiStudioSeatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidAiStudioSeatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAllocationsAllocationGidQueryKey(
  params: Parameters<typeof client.allocations>[0],
  options?: Parameters<ReturnType<typeof client.allocations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocations', '/allocations/{allocation_gid}', params, keyArgs] as const
}

export function getAllocationsAllocationGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocations>[0],
  options?: Parameters<ReturnType<typeof client.allocations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAllocationsAllocationGidQueryKey>
  >({
    queryKey: getAllocationsAllocationGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .allocations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.allocations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationsAllocationGidQueryKey>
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
      ...getAllocationsAllocationGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAllocationsAllocationGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationsAllocationGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAllocationsAllocationGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.allocations>[0]) {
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
      const { data, error } = await client.allocations(params).put(body, options)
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
  params: Parameters<typeof client.allocations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.allocations>[0]) {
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
      const { data, error } = await client.allocations(params).delete(body, options)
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
  params: Parameters<typeof client.allocations>[0],
  options?: {
    mutation?: Omit<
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

export function getAllocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(options?: Parameters<typeof client.allocations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAllocationsQueryKey>
  >({
    queryKey: getAllocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.allocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAllocations<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllocations<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.allocations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.allocations.post>[0]
          options?: Parameters<typeof client.allocations.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.attachments>[0],
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments/{attachment_gid}', params, keyArgs] as const
}

export function getAttachmentsAttachmentGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
  >({
    queryKey: getAttachmentsAttachmentGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .attachments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.attachments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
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
      ...getAttachmentsAttachmentGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttachmentsAttachmentGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsAttachmentGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttachmentsAttachmentGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.attachments>[0]) {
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
      const { data, error } = await client.attachments(params).delete(body, options)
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
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: Omit<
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

export function getAttachmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options: Parameters<typeof client.attachments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentsQueryKey>
  >({
    queryKey: getAttachmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attachments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.attachments.post>[0]
          options?: Parameters<typeof client.attachments.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/audit_log_events', params] as const
}

export function getWorkspacesWorkspaceGidAuditLogEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidAuditLogEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .audit_log_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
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
      ...getWorkspacesWorkspaceGidAuditLogEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidAuditLogEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidAuditLogEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidAuditLogEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.batch.post>[0]
          options?: Parameters<typeof client.batch.post>[1]
        },
        TOnMutateResult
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

export function getBudgetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(options: Parameters<typeof client.budgets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsQueryKey>
  >({
    queryKey: getBudgetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.budgets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBudgetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBudgets<
  TData = Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.budgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBudgetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.budgets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.budgets.post>[0]
          options?: Parameters<typeof client.budgets.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_gid}', params, keyArgs] as const
}

export function getBudgetsBudgetGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBudgetsBudgetGidQueryKey>
  >({
    queryKey: getBudgetsBudgetGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .budgets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBudgetsBudgetGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsBudgetGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBudgetsBudgetGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBudgetsBudgetGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBudgetsBudgetGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBudgetsBudgetGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBudgetsBudgetGidMutationKey() {
  return ['budgets', '/budgets/{budget_gid}', 'PUT'] as const
}

export function getPutBudgetsBudgetGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.budgets>[0]) {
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
      const { data, error } = await client.budgets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/coding_agent_sessions/{session_gid}', params, keyArgs] as const
}

export function getCommandCodingAgentSessionsSessionGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandCodingAgentSessionsSessionGidQueryKey>
  >({
    queryKey: getCommandCodingAgentSessionsSessionGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .coding_agent_sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandCodingAgentSessionsSessionGidQueryKey>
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
      ...getCommandCodingAgentSessionsSessionGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandCodingAgentSessionsSessionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandCodingAgentSessionsSessionGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandCodingAgentSessionsSessionGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getCommandCodingAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.command.coding_agents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.coding_agents.get>>['error'], null>,
>(options?: Parameters<typeof client.command.coding_agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.command.coding_agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommandCodingAgentsQueryKey>
  >({
    queryKey: getCommandCodingAgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command.coding_agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.command.coding_agents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandCodingAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.command.coding_agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommandCodingAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommandCodingAgents<
  TData = Extract<
    Awaited<ReturnType<typeof client.command.coding_agents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.coding_agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.command.coding_agents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandCodingAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.command.coding_agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommandCodingAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.command.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.command.labels.post>[0]
          options?: Parameters<typeof client.command.labels.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.command.labels>[0]) {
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
      const { data, error } = await client.command.labels(params).delete(body, options)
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
  params: Parameters<typeof client.command.labels>[0],
  options?: {
    mutation?: Omit<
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

export function getCommandReleasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.get>>['error'], null>,
>(options: Parameters<typeof client.command.releases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommandReleasesQueryKey>
  >({
    queryKey: getCommandReleasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command.releases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommandReleases<
  TData = Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.command.releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCommandReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommandReleases<
  TData = Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.command.releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCommandReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.command.releases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.command.releases.post>[0]
          options?: Parameters<typeof client.command.releases.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.command.releases>[0],
  options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases/{release_gid}', params, keyArgs] as const
}

export function getCommandReleasesReleaseGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandReleasesReleaseGidQueryKey>
  >({
    queryKey: getCommandReleasesReleaseGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .releases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandReleasesReleaseGidQueryKey>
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
      ...getCommandReleasesReleaseGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandReleasesReleaseGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandReleasesReleaseGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandReleasesReleaseGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.command.releases>[0]) {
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
      const { data, error } = await client.command.releases(params).put(body, options)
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.releases>[0]) {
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
      const { data, error } = await client.command.releases(params).delete(body, options)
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.command.releases>[0],
  options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases/{release_gid}/tickets', params, keyArgs] as const
}

export function getCommandReleasesReleaseGidTicketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandReleasesReleaseGidTicketsQueryKey>
  >({
    queryKey: getCommandReleasesReleaseGidTicketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .releases(params)
        .tickets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandReleasesReleaseGidTicketsQueryKey>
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
      ...getCommandReleasesReleaseGidTicketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandReleasesReleaseGidTickets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandReleasesReleaseGidTicketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandReleasesReleaseGidTicketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.command.releases>[0]) {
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
      const { data, error } = await client.command.releases(params).tickets.add.post(body, options)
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.command.releases>['tickets']['add']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.command.releases>['tickets']['add']['post']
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
>(params: Parameters<typeof client.command.releases>[0]) {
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
        .releases(params)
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.releases>[0]) {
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
        .releases(params)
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.releases>[0]) {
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
        .releases(params)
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
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: Omit<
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

export function getCommandTeamspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.command.teamspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.get>>['error'], null>,
>(options: Parameters<typeof client.command.teamspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommandTeamspacesQueryKey>
  >({
    queryKey: getCommandTeamspacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command.teamspaces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTeamspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.command.teamspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCommandTeamspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommandTeamspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.command.teamspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTeamspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.command.teamspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCommandTeamspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces/{teamspace_gid}', params, keyArgs] as const
}

export function getCommandTeamspacesTeamspaceGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandTeamspacesTeamspaceGidQueryKey>
  >({
    queryKey: getCommandTeamspacesTeamspaceGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .teamspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTeamspacesTeamspaceGidQueryKey>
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
      ...getCommandTeamspacesTeamspaceGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandTeamspacesTeamspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTeamspacesTeamspaceGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandTeamspacesTeamspaceGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.command.teamspaces>[0]) {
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
      const { data, error } = await client.command.teamspaces(params).put(body, options)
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
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.teamspaces>[0]) {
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
      const { data, error } = await client.command.teamspaces(params).delete(body, options)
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
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces/{teamspace_gid}/tickets', params, keyArgs] as const
}

export function getCommandTeamspacesTeamspaceGidTicketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandTeamspacesTeamspaceGidTicketsQueryKey>
  >({
    queryKey: getCommandTeamspacesTeamspaceGidTicketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .teamspaces(params)
        .tickets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTeamspacesTeamspaceGidTicketsQueryKey>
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
      ...getCommandTeamspacesTeamspaceGidTicketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandTeamspacesTeamspaceGidTickets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTeamspacesTeamspaceGidTicketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandTeamspacesTeamspaceGidTicketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.command.tickets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.command.tickets.post>[0]
          options?: Parameters<typeof client.command.tickets.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/tickets/{ticket_gid}', params, keyArgs] as const
}

export function getCommandTicketsTicketGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandTicketsTicketGidQueryKey>
  >({
    queryKey: getCommandTicketsTicketGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .tickets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTicketsTicketGidQueryKey>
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
      ...getCommandTicketsTicketGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandTicketsTicketGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTicketsTicketGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandTicketsTicketGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.command.tickets>[0]) {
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
      const { data, error } = await client.command.tickets(params).put(body, options)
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.tickets>[0]) {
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
      const { data, error } = await client.command.tickets(params).delete(body, options)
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.tickets>[0]) {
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
      const { data, error } = await client.command.tickets(params).labels.add.post(body, options)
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.tickets>[0]) {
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
      const { data, error } = await client.command.tickets(params).labels.remove.post(body, options)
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.command.tickets>['labels']['remove']['post']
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
  params: Parameters<typeof client.command.todos>[0],
  options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/todos/{todo_gid}', params, keyArgs] as const
}

export function getCommandTodosTodoGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.todos>[0],
  options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommandTodosTodoGidQueryKey>
  >({
    queryKey: getCommandTodosTodoGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.command
        .todos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTodosTodoGidQueryKey>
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
      ...getCommandTodosTodoGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommandTodosTodoGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommandTodosTodoGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommandTodosTodoGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.command.todos>[0]) {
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
      const { data, error } = await client.command.todos(params).put(body, options)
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
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.todos>[0]) {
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
      const { data, error } = await client.command.todos(params).delete(body, options)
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
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.command.tickets>[0]) {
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
      const { data, error } = await client.command.tickets(params).todos.post(body, options)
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
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/custom_field_settings', params, keyArgs] as const
}

export function getProjectsProjectGidCustomFieldSettingsQueryOptions<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getProjectsProjectGidCustomFieldSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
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
      ...getProjectsProjectGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidCustomFieldSettings<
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolios',
    '/portfolios/{portfolio_gid}/custom_field_settings',
    params,
    keyArgs,
  ] as const
}

export function getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidCustomFieldSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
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
      ...getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidCustomFieldSettings<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidCustomFieldSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGoalsGoalGidCustomFieldSettingsQueryKey(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/custom_field_settings', params, keyArgs] as const
}

export function getGoalsGoalGidCustomFieldSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsGoalGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getGoalsGoalGidCustomFieldSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goals(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidCustomFieldSettingsQueryKey>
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
      ...getGoalsGoalGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGoalsGoalGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGoalsGoalGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamGidCustomFieldSettingsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/custom_field_settings', params, keyArgs] as const
}

export function getTeamsTeamGidCustomFieldSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getTeamsTeamGidCustomFieldSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidCustomFieldSettingsQueryKey>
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
      ...getTeamsTeamGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.custom_fields.post>[0]
          options?: Parameters<typeof client.custom_fields.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.custom_fields>[0],
  options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_fields', '/custom_fields/{custom_field_gid}', params, keyArgs] as const
}

export function getCustomFieldsCustomFieldGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
  >({
    queryKey: getCustomFieldsCustomFieldGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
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
      ...getCustomFieldsCustomFieldGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomFieldsCustomFieldGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomFieldsCustomFieldGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomFieldsCustomFieldGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.custom_fields>[0]) {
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
      const { data, error } = await client.custom_fields(params).put(body, options)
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
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.custom_fields>[0]) {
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
      const { data, error } = await client.custom_fields(params).delete(body, options)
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
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/custom_fields', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidCustomFieldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .custom_fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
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
      ...getWorkspacesWorkspaceGidCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidCustomFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.custom_fields>[0]) {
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
      const { data, error } = await client.custom_fields(params).enum_options.post(body, options)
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
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.custom_fields>[0]) {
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
        .custom_fields(params)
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
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.enum_options>[0]) {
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
      const { data, error } = await client.enum_options(params).put(body, options)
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
  params: Parameters<typeof client.enum_options>[0],
  options?: {
    mutation?: Omit<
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

export function getCustomTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_types.get>>['error'], null>,
>(options?: Parameters<typeof client.custom_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomTypesQueryKey>
  >({
    queryKey: getCustomTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.custom_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomTypes<
  TData = Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custom_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomTypes<
  TData = Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.custom_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCustomTypesCustomTypeGidQueryKey(
  params: Parameters<typeof client.custom_types>[0],
  options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_types', '/custom_types/{custom_type_gid}', params, keyArgs] as const
}

export function getCustomTypesCustomTypeGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_types>[0],
  options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomTypesCustomTypeGidQueryKey>
  >({
    queryKey: getCustomTypesCustomTypeGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.custom_types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomTypesCustomTypeGidQueryKey>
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
      ...getCustomTypesCustomTypeGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomTypesCustomTypeGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomTypesCustomTypeGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomTypesCustomTypeGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.exports.graph.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.exports.graph.post>[0]
          options?: Parameters<typeof client.exports.graph.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.exports.resource.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.exports.resource.post>[0]
          options?: Parameters<typeof client.exports.resource.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.goal_relationships>[0],
  options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'goal_relationships',
    '/goal_relationships/{goal_relationship_gid}',
    params,
    keyArgs,
  ] as const
}

export function getGoalRelationshipsGoalRelationshipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
  >({
    queryKey: getGoalRelationshipsGoalRelationshipGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goal_relationships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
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
      ...getGoalRelationshipsGoalRelationshipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGoalRelationshipsGoalRelationshipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsGoalRelationshipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGoalRelationshipsGoalRelationshipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.goal_relationships>[0]) {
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
      const { data, error } = await client.goal_relationships(params).put(body, options)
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
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    mutation?: Omit<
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

export function getGoalRelationshipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.goal_relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(options: Parameters<typeof client.goal_relationships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalRelationshipsQueryKey>
  >({
    queryKey: getGoalRelationshipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.goal_relationships.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goal_relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGoalRelationshipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGoalRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.goal_relationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goal_relationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGoalRelationshipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.goals>[0]) {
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
        .goals(params)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.goals>['addSupportingRelationship']['post']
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
>(params: Parameters<typeof client.goals>[0]) {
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
        .goals(params)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}', params, keyArgs] as const
}

export function getGoalsGoalGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsGoalGidQueryKey>
  >({
    queryKey: getGoalsGoalGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGoalsGoalGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGoalsGoalGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGoalsGoalGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGoalsGoalGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGoalsGoalGidMutationKey() {
  return ['goals', '/goals/{goal_gid}', 'PUT'] as const
}

export function getPutGoalsGoalGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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

export function getGoalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(options?: Parameters<typeof client.goals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsQueryKey>
  >({
    queryKey: getGoalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.goals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGoalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGoalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.goals.post>[0]
          options?: Parameters<typeof client.goals.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).setMetric.post(body, options)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).setMetricCurrentValue.post(body, options)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).addFollowers.post(body, options)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).removeFollowers.post(body, options)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/parentGoals', params, keyArgs] as const
}

export function getGoalsGoalGidParentGoalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
  >({
    queryKey: getGoalsGoalGidParentGoalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goals(params)
        .parentGoals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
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
      ...getGoalsGoalGidParentGoalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGoalsGoalGidParentGoals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidParentGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGoalsGoalGidParentGoalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).addCustomFieldSetting.post(body, options)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.goals>[0]) {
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
        .goals(params)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>>,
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
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/{job_gid}', params, keyArgs] as const
}

export function getJobsJobGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobGidQueryKey>
  >({
    queryKey: getJobsJobGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMembershipsQueryKey(options?: Parameters<typeof client.memberships.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memberships', '/memberships', keyArgs] as const
}

export function getMembershipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMembershipsQueryKey>
  >({
    queryKey: getMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.memberships.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.memberships.post>[0]
          options?: Parameters<typeof client.memberships.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.memberships>[0],
) {
  return ['memberships', '/memberships/{membership_gid}', params] as const
}

export function getMembershipsMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: Parameters<ReturnType<typeof client.memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembershipsMembershipGidQueryKey>
  >({
    queryKey: getMembershipsMembershipGidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembershipsMembershipGidQueryKey>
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
      ...getMembershipsMembershipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMembershipsMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembershipsMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMembershipsMembershipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.memberships>[0]) {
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
      const { data, error } = await client.memberships(params).put(body, options)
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
  params: Parameters<typeof client.memberships>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.memberships>[0]) {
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
      const { data, error } = await client.memberships(params).delete(body, options)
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
  params: Parameters<typeof client.memberships>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/notifications', params, keyArgs] as const
}

export function getUsersUserGidNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidNotificationsQueryKey>
  >({
    queryKey: getUsersUserGidNotificationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .notifications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidNotificationsQueryKey>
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
      ...getUsersUserGidNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersUserGidNotificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).notifications.markRead.post(body, options)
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
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['notifications']['markRead']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.users>['notifications']['markRead']['post']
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
>(params: Parameters<typeof client.users>[0]) {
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
        .users(params)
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
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.ooo_entries>[0],
  options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', params, keyArgs] as const
}

export function getOooEntriesOooEntryGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOooEntriesOooEntryGidQueryKey>
  >({
    queryKey: getOooEntriesOooEntryGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ooo_entries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOooEntriesOooEntryGidQueryKey>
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
      ...getOooEntriesOooEntryGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOooEntriesOooEntryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOooEntriesOooEntryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOooEntriesOooEntryGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.ooo_entries>[0]) {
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
      const { data, error } = await client.ooo_entries(params).put(body, options)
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
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.ooo_entries>[0]) {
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
      const { data, error } = await client.ooo_entries(params).delete(body, options)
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
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    mutation?: Omit<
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

export function getOooEntriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.get>>['error'], null>,
>(options: Parameters<typeof client.ooo_entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOooEntriesQueryKey>
  >({
    queryKey: getOooEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ooo_entries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOooEntries<
  TData = Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOooEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ooo_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOooEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOooEntries<
  TData = Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOooEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ooo_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOooEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ooo_entries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ooo_entries.post>[0]
          options?: Parameters<typeof client.ooo_entries.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.organization_exports>[0],
  options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organization_exports',
    '/organization_exports/{organization_export_gid}',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationExportsOrganizationExportGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
  >({
    queryKey: getOrganizationExportsOrganizationExportGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organization_exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organization_exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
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
      ...getOrganizationExportsOrganizationExportGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationExportsOrganizationExportGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationExportsOrganizationExportGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationExportsOrganizationExportGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getPortfolioMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.portfolio_memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.portfolio_memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortfolioMembershipsQueryKey>
  >({
    queryKey: getPortfolioMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.portfolio_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portfolio_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortfolioMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortfolioMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portfolio_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortfolioMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPortfolioMembershipsPortfolioMembershipGidQueryKey(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolio_memberships',
    '/portfolio_memberships/{portfolio_membership_gid}',
    params,
    keyArgs,
  ] as const
}

export function getPortfolioMembershipsPortfolioMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
  >({
    queryKey: getPortfolioMembershipsPortfolioMembershipGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolio_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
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
      ...getPortfolioMembershipsPortfolioMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfolioMembershipsPortfolioMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfolioMembershipsPortfolioMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfolioMembershipsPortfolioMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolios',
    '/portfolios/{portfolio_gid}/portfolio_memberships',
    params,
    keyArgs,
  ] as const
}

export function getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidPortfolioMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .portfolio_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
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
      ...getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidPortfolioMemberships<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidPortfolioMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidPortfolioMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosQueryKey(options: Parameters<typeof client.portfolios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios', keyArgs] as const
}

export function getPortfoliosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(options: Parameters<typeof client.portfolios.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosQueryKey>
  >({
    queryKey: getPortfoliosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.portfolios.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePortfolios<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.portfolios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPortfoliosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortfolios<
  TData = Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.portfolios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPortfoliosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.portfolios.post>[0]
          options?: Parameters<typeof client.portfolios.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios/{portfolio_gid}', params, keyArgs] as const
}

export function getPortfoliosPortfolioGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortfoliosPortfolioGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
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
      ...getPortfoliosPortfolioGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPortfoliosPortfolioGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).delete(body, options)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios/{portfolio_gid}/items', params, keyArgs] as const
}

export function getPortfoliosPortfolioGidItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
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
      ...getPortfoliosPortfolioGidItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).addItem.post(body, options)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).removeItem.post(body, options)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
        .portfolios(params)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
        .portfolios(params)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).addMembers.post(body, options)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).removeMembers.post(body, options)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.portfolios>[0]) {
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
      const { data, error } = await client.portfolios(params).duplicate.post(body, options)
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project_briefs>[0],
  options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_briefs', '/project_briefs/{project_brief_gid}', params, keyArgs] as const
}

export function getProjectBriefsProjectBriefGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
  >({
    queryKey: getProjectBriefsProjectBriefGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_briefs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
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
      ...getProjectBriefsProjectBriefGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectBriefsProjectBriefGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectBriefsProjectBriefGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectBriefsProjectBriefGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project_briefs>[0]) {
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
      const { data, error } = await client.project_briefs(params).put(body, options)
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
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.project_briefs>[0]) {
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
      const { data, error } = await client.project_briefs(params).delete(body, options)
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
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).project_briefs.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project_memberships>[0],
  options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_memberships',
    '/project_memberships/{project_membership_gid}',
    params,
    keyArgs,
  ] as const
}

export function getProjectMembershipsProjectMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
  >({
    queryKey: getProjectMembershipsProjectMembershipGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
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
      ...getProjectMembershipsProjectMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectMembershipsProjectMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectMembershipsProjectMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectMembershipsProjectMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectGidProjectMembershipsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/project_memberships', params, keyArgs] as const
}

export function getProjectsProjectGidProjectMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
  >({
    queryKey: getProjectsProjectGidProjectMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .project_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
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
      ...getProjectsProjectGidProjectMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidProjectMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidProjectMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey(
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_portfolio_settings',
    '/project_portfolio_settings/{project_portfolio_setting_gid}',
    params,
    keyArgs,
  ] as const
}

export function getProjectPortfolioSettingsProjectPortfolioSettingGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey>
  >({
    queryKey: getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_portfolio_settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey>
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
      ...getProjectPortfolioSettingsProjectPortfolioSettingGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectPortfolioSettingsProjectPortfolioSettingGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectPortfolioSettingsProjectPortfolioSettingGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectPortfolioSettingsProjectPortfolioSettingGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.project_portfolio_settings>[0]) {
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
      const { data, error } = await client.project_portfolio_settings(params).put(body, options)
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
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_gid}/project_portfolio_settings',
    params,
    keyArgs,
  ] as const
}

export function getProjectsProjectGidProjectPortfolioSettingsQueryOptions<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidProjectPortfolioSettingsQueryKey>
  >({
    queryKey: getProjectsProjectGidProjectPortfolioSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .project_portfolio_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectPortfolioSettingsQueryKey>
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
      ...getProjectsProjectGidProjectPortfolioSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidProjectPortfolioSettings<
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectPortfolioSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidProjectPortfolioSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<
    ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'portfolios',
    '/portfolios/{portfolio_gid}/project_portfolio_settings',
    params,
    keyArgs,
  ] as const
}

export function getPortfoliosPortfolioGidProjectPortfolioSettingsQueryOptions<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<
    ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey>
  >({
    queryKey: getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portfolios(params)
        .project_portfolio_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey>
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
      ...getPortfoliosPortfolioGidProjectPortfolioSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortfoliosPortfolioGidProjectPortfolioSettings<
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
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortfoliosPortfolioGidProjectPortfolioSettingsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getPortfoliosPortfolioGidProjectPortfolioSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectStatusesProjectStatusGidQueryKey(
  params: Parameters<typeof client.project_statuses>[0],
  options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_statuses', '/project_statuses/{project_status_gid}', params, keyArgs] as const
}

export function getProjectStatusesProjectStatusGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
  >({
    queryKey: getProjectStatusesProjectStatusGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_statuses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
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
      ...getProjectStatusesProjectStatusGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectStatusesProjectStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectStatusesProjectStatusGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectStatusesProjectStatusGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project_statuses>[0]) {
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
      const { data, error } = await client.project_statuses(params).delete(body, options)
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
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/project_statuses', params, keyArgs] as const
}

export function getProjectsProjectGidProjectStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
  >({
    queryKey: getProjectsProjectGidProjectStatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .project_statuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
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
      ...getProjectsProjectGidProjectStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidProjectStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidProjectStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidProjectStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).project_statuses.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project_templates>[0],
  options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project_templates',
    '/project_templates/{project_template_gid}',
    params,
    keyArgs,
  ] as const
}

export function getProjectTemplatesProjectTemplateGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
  >({
    queryKey: getProjectTemplatesProjectTemplateGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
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
      ...getProjectTemplatesProjectTemplateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectTemplatesProjectTemplateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesProjectTemplateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectTemplatesProjectTemplateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project_templates>[0]) {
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
      const { data, error } = await client.project_templates(params).delete(body, options)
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
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    mutation?: Omit<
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

export function getProjectTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.project_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.project_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectTemplatesQueryKey>
  >({
    queryKey: getProjectTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.project_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.project_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.project_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.project_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsTeamGidProjectTemplatesQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/project_templates', params, keyArgs] as const
}

export function getTeamsTeamGidProjectTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
  >({
    queryKey: getTeamsTeamGidProjectTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .project_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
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
      ...getTeamsTeamGidProjectTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidProjectTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidProjectTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project_templates>[0]) {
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
        .project_templates(params)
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
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    mutation?: Omit<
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

export function getProjectsProjectGidQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}', params, keyArgs] as const
}

export function getProjectsProjectGidQueryOptions<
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
    ReturnType<typeof getProjectsProjectGidQueryKey>
  >({
    queryKey: getProjectsProjectGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectGid<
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
        ReturnType<typeof getProjectsProjectGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGid<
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
        ReturnType<typeof getProjectsProjectGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsProjectGidMutationKey() {
  return ['projects', '/projects/{project_gid}', 'PUT'] as const
}

export function getPutProjectsProjectGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
    mutationKey: getDeleteProjectsProjectGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).duplicate.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/projects', params, keyArgs] as const
}

export function getTasksTaskGidProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidProjectsQueryKey>
  >({
    queryKey: getTasksTaskGidProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidProjectsQueryKey>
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
      ...getTasksTaskGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamGidProjectsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/projects', params, keyArgs] as const
}

export function getTeamsTeamGidProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
  >({
    queryKey: getTeamsTeamGidProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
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
      ...getTeamsTeamGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.teams>[0]) {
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
      const { data, error } = await client.teams(params).projects.post(body, options)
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/projects', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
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
      ...getWorkspacesWorkspaceGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.workspaces>[0]) {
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
      const { data, error } = await client.workspaces(params).projects.post(body, options)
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/projects/search', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidProjectsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidProjectsSearchQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidProjectsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .projects.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidProjectsSearchQueryKey>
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
      ...getWorkspacesWorkspaceGidProjectsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidProjectsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidProjectsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidProjectsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.projects>[0]) {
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
        .projects(params)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>>,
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
>(params: Parameters<typeof client.projects>[0]) {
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
        .projects(params)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/task_counts', params, keyArgs] as const
}

export function getProjectsProjectGidTaskCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
  >({
    queryKey: getProjectsProjectGidTaskCountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .task_counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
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
      ...getProjectsProjectGidTaskCountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidTaskCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTaskCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidTaskCountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).addMembers.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).removeMembers.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).addFollowers.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).removeFollowers.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).saveAsTemplate.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).rollup.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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

export function getRatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rates.get>>['error'], null>,
>(options?: Parameters<typeof client.rates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatesQueryKey>
  >({
    queryKey: getRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRates<
  TData = Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRates<
  TData = Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rates.post>[0]
          options?: Parameters<typeof client.rates.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.rates>[0],
  options?: Parameters<ReturnType<typeof client.rates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rates', '/rates/{rate_gid}', params, keyArgs] as const
}

export function getRatesRateGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: Parameters<ReturnType<typeof client.rates>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatesRateGidQueryKey>
  >({
    queryKey: getRatesRateGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRatesRateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRatesRateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRatesRateGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRatesRateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRatesRateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRatesRateGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRatesRateGidMutationKey() {
  return ['rates', '/rates/{rate_gid}', 'PUT'] as const
}

export function getPutRatesRateGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rates>[0]) {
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
      const { data, error } = await client.rates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rates>[0]) {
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
      const { data, error } = await client.rates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    mutation?: Omit<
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

export function getReactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reactions.get>>['error'], null>,
>(options: Parameters<typeof client.reactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReactionsQueryKey>
  >({
    queryKey: getReactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReactions<
  TData = Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReactions<
  TData = Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTablesTableGidRecordsQueryKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/records', params, keyArgs] as const
}

export function getTablesTableGidRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableGidRecordsQueryKey>
  >({
    queryKey: getTablesTableGidRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidRecordsQueryKey>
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
      ...getTablesTableGidRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesTableGidRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTablesTableGidRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidRecordsSearchQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/records/search', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidRecordsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidRecordsSearchQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidRecordsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .records.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidRecordsSearchQueryKey>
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
      ...getWorkspacesWorkspaceGidRecordsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidRecordsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidRecordsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidRecordsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.records.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.records.post>[0]
          options?: Parameters<typeof client.records.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records/{record_gid}', params, keyArgs] as const
}

export function getRecordsRecordGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordsRecordGidQueryKey>
  >({
    queryKey: getRecordsRecordGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .records(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecordsRecordGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsRecordGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecordsRecordGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecordsRecordGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsRecordGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecordsRecordGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRecordsRecordGidMutationKey() {
  return ['records', '/records/{record_gid}', 'PUT'] as const
}

export function getPutRecordsRecordGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.records>[0]) {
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
      const { data, error } = await client.records(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.records>[0]) {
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
      const { data, error } = await client.records(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    mutation?: Omit<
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

export function getRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options: Parameters<typeof client.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.post>[0]
          options?: Parameters<typeof client.roles.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{role_gid}', params, keyArgs] as const
}

export function getRolesRoleGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesRoleGidQueryKey>
  >({
    queryKey: getRolesRoleGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRolesRoleGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesRoleGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesRoleGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRolesRoleGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesRoleGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesRoleGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRolesRoleGidMutationKey() {
  return ['roles', '/roles/{role_gid}', 'PUT'] as const
}

export function getPutRolesRoleGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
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
      const { data, error } = await client.roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.roles>[0]) {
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
      const { data, error } = await client.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rule_triggers>[0]) {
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
      const { data, error } = await client.rule_triggers(params).run.post(body, options)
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
  params: Parameters<typeof client.rule_triggers>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{section_gid}', params, keyArgs] as const
}

export function getSectionsSectionGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsSectionGidQueryKey>
  >({
    queryKey: getSectionsSectionGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSectionsSectionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsSectionGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsSectionGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsSectionGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSectionsSectionGidMutationKey() {
  return ['sections', '/sections/{section_gid}', 'PUT'] as const
}

export function getPutSectionsSectionGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sections>[0]) {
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
      const { data, error } = await client.sections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSectionsSectionGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sections>[0]) {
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
      const { data, error } = await client.sections(params).delete(body, options)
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/sections', params, keyArgs] as const
}

export function getProjectsProjectGidSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
  >({
    queryKey: getProjectsProjectGidSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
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
      ...getProjectsProjectGidSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).sections.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sections>[0]) {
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
      const { data, error } = await client.sections(params).addTask.post(body, options)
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).sections.insert.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.status_updates>[0],
  options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status_updates', '/status_updates/{status_update_gid}', params, keyArgs] as const
}

export function getStatusUpdatesStatusUpdateGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatusUpdatesStatusUpdateGidQueryKey>
  >({
    queryKey: getStatusUpdatesStatusUpdateGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .status_updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesStatusUpdateGidQueryKey>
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
      ...getStatusUpdatesStatusUpdateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatusUpdatesStatusUpdateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesStatusUpdateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatusUpdatesStatusUpdateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.status_updates>[0]) {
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
      const { data, error } = await client.status_updates(params).delete(body, options)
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
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    mutation?: Omit<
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

export function getStatusUpdatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(options: Parameters<typeof client.status_updates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusUpdatesQueryKey>
  >({
    queryKey: getStatusUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status_updates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatusUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.status_updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatusUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.status_updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatusUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.status_updates.post>[0]
          options?: Parameters<typeof client.status_updates.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stories', '/stories/{story_gid}', params, keyArgs] as const
}

export function getStoriesStoryGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoriesStoryGidQueryKey>
  >({
    queryKey: getStoriesStoryGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoriesStoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesStoryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoriesStoryGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoriesStoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesStoryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoriesStoryGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStoriesStoryGidMutationKey() {
  return ['stories', '/stories/{story_gid}', 'PUT'] as const
}

export function getPutStoriesStoryGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stories>[0]) {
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
      const { data, error } = await client.stories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.stories>[0]) {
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
      const { data, error } = await client.stories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/stories', params, keyArgs] as const
}

export function getTasksTaskGidStoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidStoriesQueryKey>
  >({
    queryKey: getTasksTaskGidStoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidStoriesQueryKey>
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
      ...getTasksTaskGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).stories.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records/{record_gid}/stories', params, keyArgs] as const
}

export function getRecordsRecordGidStoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecordsRecordGidStoriesQueryKey>
  >({
    queryKey: getRecordsRecordGidStoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .records(params)
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.records>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsRecordGidStoriesQueryKey>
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
      ...getRecordsRecordGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecordsRecordGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecordsRecordGidStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecordsRecordGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.records>[0]) {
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
      const { data, error } = await client.records(params).stories.post(body, options)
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
  params: Parameters<typeof client.records>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/stories', params, keyArgs] as const
}

export function getGoalsGoalGidStoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsGoalGidStoriesQueryKey>
  >({
    queryKey: getGoalsGoalGidStoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .goals(params)
        .stories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidStoriesQueryKey>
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
      ...getGoalsGoalGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGoalsGoalGidStories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsGoalGidStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGoalsGoalGidStoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.goals>[0]) {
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
      const { data, error } = await client.goals(params).stories.post(body, options)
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
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tables', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidTablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTablesQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTablesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTablesQueryKey>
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
      ...getWorkspacesWorkspaceGidTablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tables.post>[0]
          options?: Parameters<typeof client.tables.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}', params, keyArgs] as const
}

export function getTablesTableGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableGidQueryKey>
  >({
    queryKey: getTablesTableGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTablesTableGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTablesTableGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTablesTableGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTablesTableGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTablesTableGidMutationKey() {
  return ['tables', '/tables/{table_gid}', 'PUT'] as const
}

export function getPutTablesTableGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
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
      const { data, error } = await client.tables(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tables>[0]) {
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
      const { data, error } = await client.tables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tables>[0]) {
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
      const { data, error } = await client.tables(params).addCustomFieldSetting.post(body, options)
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
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.tables>[0]) {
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
        .tables(params)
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
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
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
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/getCustomFieldSettings', params, keyArgs] as const
}

export function getTablesTableGidGetCustomFieldSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableGidGetCustomFieldSettingsQueryKey>
  >({
    queryKey: getTablesTableGidGetCustomFieldSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .getCustomFieldSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidGetCustomFieldSettingsQueryKey>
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
      ...getTablesTableGidGetCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesTableGidGetCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidGetCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTablesTableGidGetCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTablesTableGidCustomFieldSettingsQueryKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/custom_field_settings', params, keyArgs] as const
}

export function getTablesTableGidCustomFieldSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTablesTableGidCustomFieldSettingsQueryKey>
  >({
    queryKey: getTablesTableGidCustomFieldSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .custom_field_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidCustomFieldSettingsQueryKey>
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
      ...getTablesTableGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTablesTableGidCustomFieldSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTablesTableGidCustomFieldSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTablesTableGidCustomFieldSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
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
    queryKey: getTagsQueryKey(options),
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

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tags.post>[0]
          options?: Parameters<typeof client.tags.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag_gid}', params, keyArgs] as const
}

export function getTagsTagGidQueryOptions<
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
    ReturnType<typeof getTagsTagGidQueryKey>
  >({
    queryKey: getTagsTagGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTagsTagGidMutationKey() {
  return ['tags', '/tags/{tag_gid}', 'PUT'] as const
}

export function getPutTagsTagGidMutationOptions<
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
    mutationKey: getPutTagsTagGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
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
    mutationKey: getDeleteTagsTagGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/tags', params, keyArgs] as const
}

export function getTasksTaskGidTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidTagsQueryKey>
  >({
    queryKey: getTasksTaskGidTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskGidTagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskGidTagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTagsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tags', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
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
      ...getWorkspacesWorkspaceGidTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.workspaces>[0]) {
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
      const { data, error } = await client.workspaces(params).tags.post(body, options)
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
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

export function getTaskTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.task_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskTemplatesQueryKey>
  >({
    queryKey: getTaskTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskTemplatesTaskTemplateGidQueryKey(
  params: Parameters<typeof client.task_templates>[0],
  options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_templates', '/task_templates/{task_template_gid}', params, keyArgs] as const
}

export function getTaskTemplatesTaskTemplateGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_templates>[0],
  options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskTemplatesTaskTemplateGidQueryKey>
  >({
    queryKey: getTaskTemplatesTaskTemplateGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTemplatesTaskTemplateGidQueryKey>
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
      ...getTaskTemplatesTaskTemplateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskTemplatesTaskTemplateGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTemplatesTaskTemplateGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskTemplatesTaskTemplateGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.task_templates>[0]) {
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
      const { data, error } = await client.task_templates(params).delete(body, options)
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
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.task_templates>[0]) {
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
        .task_templates(params)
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
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>>,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.post>[0]
          options?: Parameters<typeof client.tasks.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}', params, keyArgs] as const
}

export function getTasksTaskGidQueryOptions<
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
    ReturnType<typeof getTasksTaskGidQueryKey>
  >({
    queryKey: getTasksTaskGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskGid<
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
        ReturnType<typeof getTasksTaskGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskGid<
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
        ReturnType<typeof getTasksTaskGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTasksTaskGidMutationKey() {
  return ['tasks', '/tasks/{task_gid}', 'PUT'] as const
}

export function getPutTasksTaskGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).duplicate.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/tasks', params, keyArgs] as const
}

export function getProjectsProjectGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectGidTasksQueryKey>
  >({
    queryKey: getProjectsProjectGidTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTasksQueryKey>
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
      ...getProjectsProjectGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSectionsSectionGidTasksQueryKey(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{section_gid}/tasks', params, keyArgs] as const
}

export function getSectionsSectionGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsSectionGidTasksQueryKey>
  >({
    queryKey: getSectionsSectionGidTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidTasksQueryKey>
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
      ...getSectionsSectionGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSectionsSectionGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsSectionGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSectionsSectionGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsTagGidTasksQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag_gid}/tasks', params, keyArgs] as const
}

export function getTagsTagGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagGidTasksQueryKey>
  >({
    queryKey: getTagsTagGidTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagGidTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagGidTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserTaskListsUserTaskListGidTasksQueryKey(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user_task_lists',
    '/user_task_lists/{user_task_list_gid}/tasks',
    params,
    keyArgs,
  ] as const
}

export function getUserTaskListsUserTaskListGidTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
  >({
    queryKey: getUserTaskListsUserTaskListGidTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_task_lists(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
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
      ...getUserTaskListsUserTaskListGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserTaskListsUserTaskListGidTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserTaskListsUserTaskListGidTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTasksTaskGidSubtasksQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/subtasks', params, keyArgs] as const
}

export function getTasksTaskGidSubtasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
  >({
    queryKey: getTasksTaskGidSubtasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .subtasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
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
      ...getTasksTaskGidSubtasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidSubtasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidSubtasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidSubtasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).subtasks.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).setParent.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/dependencies', params, keyArgs] as const
}

export function getTasksTaskGidDependenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
  >({
    queryKey: getTasksTaskGidDependenciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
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
      ...getTasksTaskGidDependenciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidDependenciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).addDependencies.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).removeDependencies.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/dependents', params, keyArgs] as const
}

export function getTasksTaskGidDependentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidDependentsQueryKey>
  >({
    queryKey: getTasksTaskGidDependentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependentsQueryKey>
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
      ...getTasksTaskGidDependentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidDependents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidDependentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidDependentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).addDependents.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).removeDependents.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).addProject.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).removeProject.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).addTag.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).removeTag.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).addFollowers.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).removeFollowers.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).rollup.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/tasks/custom_id/{custom_id}',
    params,
    params2,
  ] as const
}

export function getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryOptions<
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .tasks.custom_id(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey>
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
      ...getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTasksCustomIdCustomId<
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['tasks']['custom_id']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTasksCustomIdCustomIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidTasksSearchQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tasks/search', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidTasksSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTasksSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .tasks.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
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
      ...getWorkspacesWorkspaceGidTasksSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTasksSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTasksSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTasksSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamMembershipsTeamMembershipGidQueryKey(
  params: Parameters<typeof client.team_memberships>[0],
  options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team_memberships', '/team_memberships/{team_membership_gid}', params, keyArgs] as const
}

export function getTeamMembershipsTeamMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
  >({
    queryKey: getTeamMembershipsTeamMembershipGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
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
      ...getTeamMembershipsTeamMembershipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamMembershipsTeamMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsTeamMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamMembershipsTeamMembershipGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getTeamMembershipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.team_memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamMembershipsQueryKey>
  >({
    queryKey: getTeamMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsTeamGidTeamMembershipsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/team_memberships', params, keyArgs] as const
}

export function getTeamsTeamGidTeamMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
  >({
    queryKey: getTeamsTeamGidTeamMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .team_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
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
      ...getTeamsTeamGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidTeamMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/team_memberships', params, keyArgs] as const
}

export function getUsersUserGidTeamMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
  >({
    queryKey: getUsersUserGidTeamMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .team_memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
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
      ...getUsersUserGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidTeamMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersUserGidTeamMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teams.post>[0]
          options?: Parameters<typeof client.teams.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}', params, keyArgs] as const
}

export function getTeamsTeamGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidQueryKey>
  >({
    queryKey: getTeamsTeamGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTeamsTeamGidMutationKey() {
  return ['teams', '/teams/{team_gid}', 'PUT'] as const
}

export function getPutTeamsTeamGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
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
      const { data, error } = await client.teams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/teams', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTeamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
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
      ...getWorkspacesWorkspaceGidTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidTeamsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/teams', params, keyArgs] as const
}

export function getUsersUserGidTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidTeamsQueryKey>
  >({
    queryKey: getUsersUserGidTeamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserGidTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserGidTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserGidTeamsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.teams>[0]) {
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
      const { data, error } = await client.teams(params).addUser.post(body, options)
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.teams>[0]) {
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
      const { data, error } = await client.teams(params).removeUser.post(body, options)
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.time_periods>[0],
  options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods/{time_period_gid}', params, keyArgs] as const
}

export function getTimePeriodsTimePeriodGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
  >({
    queryKey: getTimePeriodsTimePeriodGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_periods(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.time_periods>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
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
      ...getTimePeriodsTimePeriodGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimePeriodsTimePeriodGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsTimePeriodGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimePeriodsTimePeriodGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTimePeriodsQueryKey(options: Parameters<typeof client.time_periods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods', keyArgs] as const
}

export function getTimePeriodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(options: Parameters<typeof client.time_periods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimePeriodsQueryKey>
  >({
    queryKey: getTimePeriodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_periods.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimePeriods<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_periods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimePeriodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimePeriods<
  TData = Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_periods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimePeriodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}',
    params,
    keyArgs,
  ] as const
}

export function getTimeTrackingCategoriesTimeTrackingCategoryGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey>
  >({
    queryKey: getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_tracking_categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey>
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
      ...getTimeTrackingCategoriesTimeTrackingCategoryGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimeTrackingCategoriesTimeTrackingCategoryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingCategoriesTimeTrackingCategoryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimeTrackingCategoriesTimeTrackingCategoryGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.time_tracking_categories>[0]) {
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
      const { data, error } = await client.time_tracking_categories(params).put(body, options)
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.time_tracking_categories>[0]) {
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
      const { data, error } = await client.time_tracking_categories(params).delete(body, options)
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: Parameters<
    ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}/time_tracking_entries',
    params,
    keyArgs,
  ] as const
}

export function getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryOptions<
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: Parameters<
    ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey>
  >({
    queryKey: getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_tracking_categories(params)
        .time_tracking_entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey
        >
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
      ...getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries<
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
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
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

export function getTimeTrackingCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.get>>['error'], null>,
>(options: Parameters<typeof client.time_tracking_categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimeTrackingCategoriesQueryKey>
  >({
    queryKey: getTimeTrackingCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_tracking_categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_tracking_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimeTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_tracking_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimeTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/time_tracking_entries', params, keyArgs] as const
}

export function getTasksTaskGidTimeTrackingEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskGidTimeTrackingEntriesQueryKey>
  >({
    queryKey: getTasksTaskGidTimeTrackingEntriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .time_tracking_entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidTimeTrackingEntriesQueryKey>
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
      ...getTasksTaskGidTimeTrackingEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskGidTimeTrackingEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskGidTimeTrackingEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskGidTimeTrackingEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).time_tracking_entries.post(body, options)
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
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'time_tracking_entries',
    '/time_tracking_entries/{time_tracking_entry_gid}',
    params,
    keyArgs,
  ] as const
}

export function getTimeTrackingEntriesTimeTrackingEntryGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimeTrackingEntriesTimeTrackingEntryGidQueryKey>
  >({
    queryKey: getTimeTrackingEntriesTimeTrackingEntryGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_tracking_entries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingEntriesTimeTrackingEntryGidQueryKey>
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
      ...getTimeTrackingEntriesTimeTrackingEntryGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimeTrackingEntriesTimeTrackingEntryGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingEntriesTimeTrackingEntryGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimeTrackingEntriesTimeTrackingEntryGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.time_tracking_entries>[0]) {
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
      const { data, error } = await client.time_tracking_entries(params).put(body, options)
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
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.time_tracking_entries>[0]) {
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
      const { data, error } = await client.time_tracking_entries(params).delete(body, options)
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
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    mutation?: Omit<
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

export function getTimeTrackingEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_entries.get>>['error'], null>,
>(options?: Parameters<typeof client.time_tracking_entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_tracking_entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeTrackingEntriesQueryKey>
  >({
    queryKey: getTimeTrackingEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_tracking_entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_tracking_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimeTrackingEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeTrackingEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeTrackingEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_tracking_entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimeTrackingEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey(
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'timesheet_approval_statuses',
    '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
    params,
    keyArgs,
  ] as const
}

export function getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey>
  >({
    queryKey: getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timesheet_approval_statuses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey>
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
      ...getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimesheetApprovalStatusesTimesheetApprovalStatusGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimesheetApprovalStatusesTimesheetApprovalStatusGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.timesheet_approval_statuses>[0]) {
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
      const { data, error } = await client.timesheet_approval_statuses(params).put(body, options)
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
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: {
    mutation?: Omit<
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

export function getTimesheetApprovalStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.timesheet_approval_statuses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimesheetApprovalStatusesQueryKey>
  >({
    queryKey: getTimesheetApprovalStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timesheet_approval_statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetApprovalStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timesheet_approval_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimesheetApprovalStatusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimesheetApprovalStatuses<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetApprovalStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timesheet_approval_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimesheetApprovalStatusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/typeahead', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidTypeaheadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidTypeaheadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .typeahead.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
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
      ...getWorkspacesWorkspaceGidTypeaheadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidTypeahead<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidTypeaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidTypeaheadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserTaskListsUserTaskListGidQueryKey(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_task_lists', '/user_task_lists/{user_task_list_gid}', params, keyArgs] as const
}

export function getUserTaskListsUserTaskListGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
  >({
    queryKey: getUserTaskListsUserTaskListGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_task_lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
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
      ...getUserTaskListsUserTaskListGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserTaskListsUserTaskListGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserTaskListsUserTaskListGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserTaskListsUserTaskListGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidUserTaskListQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/user_task_list', params, keyArgs] as const
}

export function getUsersUserGidUserTaskListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
  >({
    queryKey: getUsersUserGidUserTaskListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .user_task_list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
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
      ...getUsersUserGidUserTaskListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidUserTaskList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidUserTaskListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserGidUserTaskListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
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
    queryKey: getUsersQueryKey(options),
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

export function getUsersUserGidQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}', params, keyArgs] as const
}

export function getUsersUserGidQueryOptions<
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
    ReturnType<typeof getUsersUserGidQueryKey>
  >({
    queryKey: getUsersUserGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersUserGidMutationKey() {
  return ['users', '/users/{user_gid}', 'PUT'] as const
}

export function getPutUsersUserGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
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
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/favorites', params, keyArgs] as const
}

export function getUsersUserGidFavoritesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidFavoritesQueryKey>
  >({
    queryKey: getUsersUserGidFavoritesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .favorites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidFavoritesQueryKey>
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
      ...getUsersUserGidFavoritesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidFavorites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidFavoritesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserGidFavoritesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsTeamGidUsersQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/users', params, keyArgs] as const
}

export function getTeamsTeamGidUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamGidUsersQueryKey>
  >({
    queryKey: getTeamsTeamGidUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamGidUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamGidUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidUsersQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/users', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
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
      ...getWorkspacesWorkspaceGidUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidUsersUserGidQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/users/{user_gid}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidUsersUserGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidUsersUserGidQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidUsersUserGidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidUsersUserGidQueryKey>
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
      ...getWorkspacesWorkspaceGidUsersUserGidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidUsersUserGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidUsersUserGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidUsersUserGidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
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
      const { data, error } = await client.workspaces(params).users(params2).put(body, options)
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
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.webhooks.get>[0]) {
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
        fetch: { ...options.fetch, signal },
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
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

export function getWebhooksWebhookGidQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhook_gid}', params, keyArgs] as const
}

export function getWebhooksWebhookGidQueryOptions<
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
    ReturnType<typeof getWebhooksWebhookGidQueryKey>
  >({
    queryKey: getWebhooksWebhookGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookGid<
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
        ReturnType<typeof getWebhooksWebhookGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookGid<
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
        ReturnType<typeof getWebhooksWebhookGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookGidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksWebhookGidMutationKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'PUT'] as const
}

export function getPutWebhooksWebhookGidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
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
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksWebhookGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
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
    mutationKey: getDeleteWebhooksWebhookGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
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
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspace_memberships',
    '/workspace_memberships/{workspace_membership_gid}',
    params,
    keyArgs,
  ] as const
}

export function getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
  >({
    queryKey: getWorkspaceMembershipsWorkspaceMembershipGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspace_memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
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
      ...getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspaceMembershipsWorkspaceMembershipGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspaceMembershipsWorkspaceMembershipGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspaceMembershipsWorkspaceMembershipGidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserGidWorkspaceMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/workspace_memberships', params, keyArgs] as const
}

export function getUsersUserGidWorkspaceMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
  >({
    queryKey: getUsersUserGidWorkspaceMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .workspace_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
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
      ...getUsersUserGidWorkspaceMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserGidWorkspaceMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserGidWorkspaceMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserGidWorkspaceMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workspaces',
    '/workspaces/{workspace_gid}/workspace_memberships',
    params,
    keyArgs,
  ] as const
}

export function getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .workspace_memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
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
      ...getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidWorkspaceMemberships<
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidWorkspaceMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidWorkspaceMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkspacesQueryKey(options?: Parameters<typeof client.workspaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces', keyArgs] as const
}

export function getWorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesQueryKey>
  >({
    queryKey: getWorkspacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkspacesWorkspaceGidQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}', params, keyArgs] as const
}

export function getWorkspacesWorkspaceGidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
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
      ...getWorkspacesWorkspaceGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.workspaces>[0]) {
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
      const { data, error } = await client.workspaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.workspaces>[0]) {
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
      const { data, error } = await client.workspaces(params).addUser.post(body, options)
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.workspaces>[0]) {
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
      const { data, error } = await client.workspaces(params).removeUser.post(body, options)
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/events', params] as const
}

export function getWorkspacesWorkspaceGidEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceGidEventsQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceGidEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidEventsQueryKey>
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
      ...getWorkspacesWorkspaceGidEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceGidEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceGidEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceGidEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
