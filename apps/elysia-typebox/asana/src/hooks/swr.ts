import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAccessRequestsKey(options: Parameters<typeof client.access_requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access_requests', '/access_requests', keyArgs] as const
}

export function useGetAccessRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.access_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccessRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.access_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.access_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccessRequestsKey() {
  return ['access_requests', '/access_requests', 'POST'] as const
}

export function usePostAccessRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.access_requests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.access_requests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.access_requests.post>[0]
      options?: Parameters<typeof client.access_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.access_requests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.access_requests.post>[0]
        options?: Parameters<typeof client.access_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.access_requests.post>[0]
            options?: Parameters<typeof client.access_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.access_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccessRequestsAccessRequestGidApproveKey() {
  return ['access_requests', '/access_requests/{access_request_gid}/approve', 'POST'] as const
}

export function usePostAccessRequestsAccessRequestGidApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsAccessRequestGidApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_requests>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.access_requests>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .access_requests(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccessRequestsAccessRequestGidRejectKey() {
  return ['access_requests', '/access_requests/{access_request_gid}/reject', 'POST'] as const
}

export function usePostAccessRequestsAccessRequestGidReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsAccessRequestGidRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_requests>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.access_requests>['reject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .access_requests(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidAgentsKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/agents', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAgentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAgentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgentsAgentGidKey(
  params: Parameters<typeof client.agents>[0],
  options?: Parameters<ReturnType<typeof client.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/{agent_gid}', params, keyArgs] as const
}

export function useGetAgentsAgentGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentsAgentGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentsAgentGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentsAgentGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidAiStudioRunsKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/ai_studio/runs', params] as const
}

export function useGetWorkspacesWorkspaceGidAiStudioRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAiStudioRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).ai_studio.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidAiStudioRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAiStudioRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).ai_studio.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidAiStudioSeatsKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/ai_studio/seats', params] as const
}

export function useGetWorkspacesWorkspaceGidAiStudioSeats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAiStudioSeatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).ai_studio.seats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidAiStudioSeats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAiStudioSeatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['ai_studio']['seats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).ai_studio.seats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAllocationsAllocationGidKey(
  params: Parameters<typeof client.allocations>[0],
  options?: Parameters<ReturnType<typeof client.allocations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocations', '/allocations/{allocation_gid}', params, keyArgs] as const
}

export function useGetAllocationsAllocationGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAllocationsAllocationGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.allocations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAllocationsAllocationGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAllocationsAllocationGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.allocations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAllocationsAllocationGidKey() {
  return ['allocations', '/allocations/{allocation_gid}', 'PUT'] as const
}

export function usePutAllocationsAllocationGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.allocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.allocations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAllocationsAllocationGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.allocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.allocations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.allocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.allocations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.allocations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAllocationsAllocationGidKey() {
  return ['allocations', '/allocations/{allocation_gid}', 'DELETE'] as const
}

export function useDeleteAllocationsAllocationGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.allocations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.allocations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAllocationsAllocationGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.allocations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.allocations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.allocations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.allocations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.allocations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.allocations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAllocationsKey(options?: Parameters<typeof client.allocations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocations', '/allocations', keyArgs] as const
}

export function useGetAllocations<
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.allocations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAllocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAllocations<
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.allocations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAllocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAllocationsKey() {
  return ['allocations', '/allocations', 'POST'] as const
}

export function usePostAllocations<
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.allocations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.allocations.post>[0]
      options?: Parameters<typeof client.allocations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.allocations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.allocations.post>[0]
        options?: Parameters<typeof client.allocations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.allocations.post>[0]
            options?: Parameters<typeof client.allocations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.allocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAttachmentsAttachmentGidKey(
  params: Parameters<typeof client.attachments>[0],
  options?: Parameters<ReturnType<typeof client.attachments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments/{attachment_gid}', params, keyArgs] as const
}

export function useGetAttachmentsAttachmentGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttachmentsAttachmentGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttachmentsAttachmentGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attachments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttachmentsAttachmentGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAttachmentsAttachmentGidKey() {
  return ['attachments', '/attachments/{attachment_gid}', 'DELETE'] as const
}

export function useDeleteAttachmentsAttachmentGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAttachmentsAttachmentGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attachments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAttachmentsKey(options: Parameters<typeof client.attachments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments', keyArgs] as const
}

export function useGetAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttachmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttachmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAttachmentsKey() {
  return ['attachments', '/attachments', 'POST'] as const
}

export function usePostAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.attachments.post>[0]
      options?: Parameters<typeof client.attachments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.attachments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.attachments.post>[0]
        options?: Parameters<typeof client.attachments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.attachments.post>[0]
            options?: Parameters<typeof client.attachments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.attachments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidAuditLogEventsKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/audit_log_events', params] as const
}

export function useGetWorkspacesWorkspaceGidAuditLogEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAuditLogEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).audit_log_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidAuditLogEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['audit_log_events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidAuditLogEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['audit_log_events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).audit_log_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBatchKey() {
  return ['batch', '/batch', 'POST'] as const
}

export function usePostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.batch.post>[0]
      options?: Parameters<typeof client.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.batch.post>[0]
        options?: Parameters<typeof client.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBudgetsKey(options: Parameters<typeof client.budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets', keyArgs] as const
}

export function useGetBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.budgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.budgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.budgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.budgets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.budgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBudgetsKey() {
  return ['budgets', '/budgets', 'POST'] as const
}

export function usePostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.budgets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.budgets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.budgets.post>[0]
      options?: Parameters<typeof client.budgets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBudgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.budgets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.budgets.post>[0]
        options?: Parameters<typeof client.budgets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.budgets.post>[0]
            options?: Parameters<typeof client.budgets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.budgets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBudgetsBudgetGidKey(
  params: Parameters<typeof client.budgets>[0],
  options?: Parameters<ReturnType<typeof client.budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['budgets', '/budgets/{budget_gid}', params, keyArgs] as const
}

export function useGetBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsBudgetGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.budgets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.budgets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBudgetsBudgetGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.budgets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBudgetsBudgetGidKey() {
  return ['budgets', '/budgets/{budget_gid}', 'PUT'] as const
}

export function usePutBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.budgets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.budgets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBudgetsBudgetGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.budgets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.budgets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.budgets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.budgets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBudgetsBudgetGidKey() {
  return ['budgets', '/budgets/{budget_gid}', 'DELETE'] as const
}

export function useDeleteBudgetsBudgetGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.budgets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.budgets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.budgets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBudgetsBudgetGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.budgets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.budgets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.budgets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.budgets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.budgets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.budgets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandCodingAgentSessionsKey() {
  return ['command', '/command/coding_agent_sessions', 'POST'] as const
}

export function usePostCommandCodingAgentSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.command.coding_agent_sessions.post>[0]
      options?: Parameters<typeof client.command.coding_agent_sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandCodingAgentSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.command.coding_agent_sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.command.coding_agent_sessions.post>[0]
        options?: Parameters<typeof client.command.coding_agent_sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.command.coding_agent_sessions.post>[0]
            options?: Parameters<typeof client.command.coding_agent_sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.coding_agent_sessions.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandCodingAgentSessionsSessionGidKey(
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/coding_agent_sessions/{session_gid}', params, keyArgs] as const
}

export function useGetCommandCodingAgentSessionsSessionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandCodingAgentSessionsSessionGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command
          .coding_agent_sessions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandCodingAgentSessionsSessionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.coding_agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.coding_agent_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandCodingAgentSessionsSessionGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.coding_agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command
          .coding_agent_sessions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommandCodingAgentsKey(
  options?: Parameters<typeof client.command.coding_agents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/coding_agents', keyArgs] as const
}

export function useGetCommandCodingAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.command.coding_agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.coding_agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.command.coding_agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandCodingAgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.command.coding_agents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.coding_agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandCodingAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.command.coding_agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.coding_agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.command.coding_agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandCodingAgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.command.coding_agents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.coding_agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommandLabelsKey() {
  return ['command', '/command/labels', 'POST'] as const
}

export function usePostCommandLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.command.labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.command.labels.post>[0]
      options?: Parameters<typeof client.command.labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.command.labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.command.labels.post>[0]
        options?: Parameters<typeof client.command.labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.command.labels.post>[0]
            options?: Parameters<typeof client.command.labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommandLabelsLabelGidKey() {
  return ['command', '/command/labels/{label_gid}', 'DELETE'] as const
}

export function useDeleteCommandLabelsLabelGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.labels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommandLabelsLabelGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.labels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.command.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.labels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.labels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandReleasesKey(
  options: Parameters<typeof client.command.releases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases', keyArgs] as const
}

export function useGetCommandReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.command.releases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandReleasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.releases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.command.releases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandReleasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.command.releases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.releases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommandReleasesKey() {
  return ['command', '/command/releases', 'POST'] as const
}

export function usePostCommandReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.command.releases.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.releases.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.command.releases.post>[0]
      options?: Parameters<typeof client.command.releases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandReleasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.command.releases.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.command.releases.post>[0]
        options?: Parameters<typeof client.command.releases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.command.releases.post>[0]
            options?: Parameters<typeof client.command.releases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.releases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandReleasesReleaseGidKey(
  params: Parameters<typeof client.command.releases>[0],
  options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases/{release_gid}', params, keyArgs] as const
}

export function useGetCommandReleasesReleaseGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandReleasesReleaseGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.releases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandReleasesReleaseGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.releases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandReleasesReleaseGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.releases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCommandReleasesReleaseGidKey() {
  return ['command', '/command/releases/{release_gid}', 'PUT'] as const
}

export function usePutCommandReleasesReleaseGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.releases>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCommandReleasesReleaseGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.releases>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.command.releases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.releases>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.releases(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommandReleasesReleaseGidKey() {
  return ['command', '/command/releases/{release_gid}', 'DELETE'] as const
}

export function useDeleteCommandReleasesReleaseGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.releases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.releases>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommandReleasesReleaseGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.releases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.releases>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.command.releases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.releases>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.releases(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandReleasesReleaseGidTicketsKey(
  params: Parameters<typeof client.command.releases>[0],
  options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/releases/{release_gid}/tickets', params, keyArgs] as const
}

export function useGetCommandReleasesReleaseGidTickets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandReleasesReleaseGidTicketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.releases(params).tickets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandReleasesReleaseGidTickets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.releases>['tickets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandReleasesReleaseGidTicketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.releases(params).tickets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommandReleasesReleaseGidTicketsAddKey() {
  return ['command', '/command/releases/{release_gid}/tickets/add', 'POST'] as const
}

export function usePostCommandReleasesReleaseGidTicketsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['tickets']['add']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['tickets']['add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandReleasesReleaseGidTicketsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.releases>['tickets']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['tickets']['add']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['tickets']['add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .releases(params)
          .tickets.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandReleasesReleaseGidTicketsRemoveKey() {
  return ['command', '/command/releases/{release_gid}/tickets/remove', 'POST'] as const
}

export function usePostCommandReleasesReleaseGidTicketsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['tickets']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandReleasesReleaseGidTicketsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['tickets']['remove']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['tickets']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['tickets']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .releases(params)
          .tickets.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandReleasesReleaseGidTeamspacesAddKey() {
  return ['command', '/command/releases/{release_gid}/teamspaces/add', 'POST'] as const
}

export function usePostCommandReleasesReleaseGidTeamspacesAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandReleasesReleaseGidTeamspacesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.releases>['teamspaces']['add']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .releases(params)
          .teamspaces.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandReleasesReleaseGidTeamspacesRemoveKey() {
  return ['command', '/command/releases/{release_gid}/teamspaces/remove', 'POST'] as const
}

export function usePostCommandReleasesReleaseGidTeamspacesRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandReleasesReleaseGidTeamspacesRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.releases>['teamspaces']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .releases(params)
          .teamspaces.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandTeamspacesKey(
  options: Parameters<typeof client.command.teamspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces', keyArgs] as const
}

export function useGetCommandTeamspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.command.teamspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTeamspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.teamspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandTeamspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.command.teamspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTeamspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.command.teamspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.teamspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommandTeamspacesKey() {
  return ['command', '/command/teamspaces', 'POST'] as const
}

export function usePostCommandTeamspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.command.teamspaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.teamspaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.command.teamspaces.post>[0]
      options?: Parameters<typeof client.command.teamspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandTeamspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.command.teamspaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.command.teamspaces.post>[0]
        options?: Parameters<typeof client.command.teamspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.command.teamspaces.post>[0]
            options?: Parameters<typeof client.command.teamspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.teamspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandTeamspacesTeamspaceGidKey(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces/{teamspace_gid}', params, keyArgs] as const
}

export function useGetCommandTeamspacesTeamspaceGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTeamspacesTeamspaceGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.teamspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandTeamspacesTeamspaceGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTeamspacesTeamspaceGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.teamspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCommandTeamspacesTeamspaceGidKey() {
  return ['command', '/command/teamspaces/{teamspace_gid}', 'PUT'] as const
}

export function usePutCommandTeamspacesTeamspaceGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCommandTeamspacesTeamspaceGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.teamspaces>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.teamspaces(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommandTeamspacesTeamspaceGidKey() {
  return ['command', '/command/teamspaces/{teamspace_gid}', 'DELETE'] as const
}

export function useDeleteCommandTeamspacesTeamspaceGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommandTeamspacesTeamspaceGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.teamspaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .teamspaces(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandTeamspacesTeamspaceGidTicketsKey(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/teamspaces/{teamspace_gid}/tickets', params, keyArgs] as const
}

export function useGetCommandTeamspacesTeamspaceGidTickets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTeamspacesTeamspaceGidTicketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.teamspaces(params).tickets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandTeamspacesTeamspaceGidTickets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.teamspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.teamspaces>['tickets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTeamspacesTeamspaceGidTicketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.teamspaces>['tickets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.teamspaces(params).tickets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommandTicketsKey() {
  return ['command', '/command/tickets', 'POST'] as const
}

export function usePostCommandTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.command.tickets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.command.tickets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.command.tickets.post>[0]
      options?: Parameters<typeof client.command.tickets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandTicketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.command.tickets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.command.tickets.post>[0]
        options?: Parameters<typeof client.command.tickets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.command.tickets.post>[0]
            options?: Parameters<typeof client.command.tickets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.tickets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandTicketsTicketGidKey(
  params: Parameters<typeof client.command.tickets>[0],
  options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/tickets/{ticket_gid}', params, keyArgs] as const
}

export function useGetCommandTicketsTicketGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTicketsTicketGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.tickets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandTicketsTicketGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.tickets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTicketsTicketGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.tickets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCommandTicketsTicketGidKey() {
  return ['command', '/command/tickets/{ticket_gid}', 'PUT'] as const
}

export function usePutCommandTicketsTicketGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCommandTicketsTicketGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.command.tickets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.tickets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.tickets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommandTicketsTicketGidKey() {
  return ['command', '/command/tickets/{ticket_gid}', 'DELETE'] as const
}

export function useDeleteCommandTicketsTicketGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommandTicketsTicketGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.tickets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.tickets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandTicketsTicketGidLabelsAddKey() {
  return ['command', '/command/tickets/{ticket_gid}/labels/add', 'POST'] as const
}

export function usePostCommandTicketsTicketGidLabelsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandTicketsTicketGidLabelsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.command.tickets>['labels']['add']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.command.tickets>['labels']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .tickets(params)
          .labels.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandTicketsTicketGidLabelsRemoveKey() {
  return ['command', '/command/tickets/{ticket_gid}/labels/remove', 'POST'] as const
}

export function usePostCommandTicketsTicketGidLabelsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.tickets>['labels']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandTicketsTicketGidLabelsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['labels']['remove']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.command.tickets>['labels']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.command.tickets>['labels']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.command.tickets>['labels']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .tickets(params)
          .labels.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommandTodosTodoGidKey(
  params: Parameters<typeof client.command.todos>[0],
  options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['command', '/command/todos/{todo_gid}', params, keyArgs] as const
}

export function useGetCommandTodosTodoGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTodosTodoGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.todos(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommandTodosTodoGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.command.todos>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommandTodosTodoGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.command.todos(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCommandTodosTodoGidKey() {
  return ['command', '/command/todos/{todo_gid}', 'PUT'] as const
}

export function usePutCommandTodosTodoGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.todos>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.todos>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCommandTodosTodoGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.todos>['put']>[0]
        options?: Parameters<ReturnType<typeof client.command.todos>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.command.todos>['put']>[0]
            options?: Parameters<ReturnType<typeof client.command.todos>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.todos(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommandTodosTodoGidKey() {
  return ['command', '/command/todos/{todo_gid}', 'DELETE'] as const
}

export function useDeleteCommandTodosTodoGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.todos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.todos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.todos>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommandTodosTodoGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.todos>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.command.todos>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.command.todos>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.command.todos>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.command.todos>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command.todos(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommandTicketsTicketGidTodosKey() {
  return ['command', '/command/tickets/{ticket_gid}/todos', 'POST'] as const
}

export function usePostCommandTicketsTicketGidTodos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.command.tickets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommandTicketsTicketGidTodosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.command.tickets>['todos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[0]
        options?: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[0]
            options?: Parameters<ReturnType<typeof client.command.tickets>['todos']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.command
          .tickets(params)
          .todos.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidCustomFieldSettingsKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/custom_field_settings', params, keyArgs] as const
}

export function useGetProjectsProjectGidCustomFieldSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidCustomFieldSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortfoliosPortfolioGidCustomFieldSettingsKey(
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

export function useGetPortfoliosPortfolioGidCustomFieldSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .portfolios(params)
          .custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfoliosPortfolioGidCustomFieldSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .portfolios(params)
          .custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGoalsGoalGidCustomFieldSettingsKey(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/custom_field_settings', params, keyArgs] as const
}

export function useGetGoalsGoalGidCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoalsGoalGidCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamsTeamGidCustomFieldSettingsKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/custom_field_settings', params, keyArgs] as const
}

export function useGetTeamsTeamGidCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamGidCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomFieldsKey() {
  return ['custom_fields', '/custom_fields', 'POST'] as const
}

export function usePostCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_fields.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.custom_fields.post>[0]
      options?: Parameters<typeof client.custom_fields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.custom_fields.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.custom_fields.post>[0]
        options?: Parameters<typeof client.custom_fields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.custom_fields.post>[0]
            options?: Parameters<typeof client.custom_fields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_fields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomFieldsCustomFieldGidKey(
  params: Parameters<typeof client.custom_fields>[0],
  options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_fields', '/custom_fields/{custom_field_gid}', params, keyArgs] as const
}

export function useGetCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsCustomFieldGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomFieldsCustomFieldGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomFieldsCustomFieldGidKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', 'PUT'] as const
}

export function usePutCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
        options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomFieldsCustomFieldGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
        options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.custom_fields>['put']>[0]
            options?: Parameters<ReturnType<typeof client.custom_fields>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_fields(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomFieldsCustomFieldGidKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}', 'DELETE'] as const
}

export function useDeleteCustomFieldsCustomFieldGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomFieldsCustomFieldGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.custom_fields>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_fields(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidCustomFieldsKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/custom_fields', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidCustomFieldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['custom_fields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidCustomFieldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['custom_fields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}/enum_options', 'POST'] as const
}

export function usePostCustomFieldsCustomFieldGidEnumOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
        options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomFieldsCustomFieldGidEnumOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
        options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[0]
            options?: Parameters<ReturnType<typeof client.custom_fields>['enum_options']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .custom_fields(params)
          .enum_options.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomFieldsCustomFieldGidEnumOptionsInsertKey() {
  return ['custom_fields', '/custom_fields/{custom_field_gid}/enum_options/insert', 'POST'] as const
}

export function usePostCustomFieldsCustomFieldGidEnumOptionsInsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomFieldsCustomFieldGidEnumOptionsInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.custom_fields>['enum_options']['insert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .custom_fields(params)
          .enum_options.insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEnumOptionsEnumOptionGidKey() {
  return ['enum_options', '/enum_options/{enum_option_gid}', 'PUT'] as const
}

export function usePutEnumOptionsEnumOptionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enum_options>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
        options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEnumOptionsEnumOptionGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enum_options>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
        options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.enum_options>['put']>[0]
            options?: Parameters<ReturnType<typeof client.enum_options>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.enum_options(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomTypesKey(options?: Parameters<typeof client.custom_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_types', '/custom_types', keyArgs] as const
}

export function useGetCustomTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.custom_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.custom_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.custom_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomTypesCustomTypeGidKey(
  params: Parameters<typeof client.custom_types>[0],
  options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_types', '/custom_types/{custom_type_gid}', params, keyArgs] as const
}

export function useGetCustomTypesCustomTypeGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTypesCustomTypeGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomTypesCustomTypeGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTypesCustomTypeGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExportsGraphKey() {
  return ['exports', '/exports/graph', 'POST'] as const
}

export function usePostExportsGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.graph.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.graph.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.graph.post>[0]
      options?: Parameters<typeof client.exports.graph.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.graph.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.graph.post>[0]
        options?: Parameters<typeof client.exports.graph.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.graph.post>[0]
            options?: Parameters<typeof client.exports.graph.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.graph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsResourceKey() {
  return ['exports', '/exports/resource', 'POST'] as const
}

export function usePostExportsResource<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.resource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.resource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.resource.post>[0]
      options?: Parameters<typeof client.exports.resource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.resource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.resource.post>[0]
        options?: Parameters<typeof client.exports.resource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.resource.post>[0]
            options?: Parameters<typeof client.exports.resource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.resource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoalRelationshipsGoalRelationshipGidKey(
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

export function useGetGoalRelationshipsGoalRelationshipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalRelationshipsGoalRelationshipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goal_relationships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoalRelationshipsGoalRelationshipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goal_relationships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalRelationshipsGoalRelationshipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goal_relationships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGoalRelationshipsGoalRelationshipGidKey() {
  return ['goal_relationships', '/goal_relationships/{goal_relationship_gid}', 'PUT'] as const
}

export function usePutGoalRelationshipsGoalRelationshipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goal_relationships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGoalRelationshipsGoalRelationshipGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goal_relationships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goal_relationships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.goal_relationships>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.goal_relationships(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoalRelationshipsKey(
  options: Parameters<typeof client.goal_relationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goal_relationships', '/goal_relationships', keyArgs] as const
}

export function useGetGoalRelationships<
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.goal_relationships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalRelationshipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goal_relationships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoalRelationships<
  TError = Exclude<Awaited<ReturnType<typeof client.goal_relationships.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.goal_relationships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalRelationshipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.goal_relationships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goal_relationships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGoalsGoalGidAddSupportingRelationshipKey() {
  return ['goals', '/goals/{goal_gid}/addSupportingRelationship', 'POST'] as const
}

export function usePostGoalsGoalGidAddSupportingRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.goals>['addSupportingRelationship']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidAddSupportingRelationshipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['addSupportingRelationship']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.goals>['addSupportingRelationship']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.goals>['addSupportingRelationship']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['addSupportingRelationship']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .goals(params)
          .addSupportingRelationship.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGoalsGoalGidRemoveSupportingRelationshipKey() {
  return ['goals', '/goals/{goal_gid}/removeSupportingRelationship', 'POST'] as const
}

export function usePostGoalsGoalGidRemoveSupportingRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidRemoveSupportingRelationshipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['removeSupportingRelationship']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['removeSupportingRelationship']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .goals(params)
          .removeSupportingRelationship.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoalsGoalGidKey(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}', params, keyArgs] as const
}

export function useGetGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGoalsGoalGidKey() {
  return ['goals', '/goals/{goal_gid}', 'PUT'] as const
}

export function usePutGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGoalsGoalGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.goals>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['put']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['put']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.goals(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGoalsGoalGidKey() {
  return ['goals', '/goals/{goal_gid}', 'DELETE'] as const
}

export function useDeleteGoalsGoalGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGoalsGoalGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.goals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.goals(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoalsKey(options?: Parameters<typeof client.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals', keyArgs] as const
}

export function useGetGoals<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.goals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGoalsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoals<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.goals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGoalsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGoalsKey() {
  return ['goals', '/goals', 'POST'] as const
}

export function usePostGoals<
  TError = Exclude<Awaited<ReturnType<typeof client.goals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.goals.post>[0]
      options?: Parameters<typeof client.goals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.goals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.goals.post>[0]
        options?: Parameters<typeof client.goals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.goals.post>[0]
            options?: Parameters<typeof client.goals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.goals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGoalsGoalGidSetMetricKey() {
  return ['goals', '/goals/{goal_gid}/setMetric', 'POST'] as const
}

export function usePostGoalsGoalGidSetMetric<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidSetMetricKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['setMetric']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['setMetric']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.goals(params).setMetric.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGoalsGoalGidSetMetricCurrentValueKey() {
  return ['goals', '/goals/{goal_gid}/setMetricCurrentValue', 'POST'] as const
}

export function usePostGoalsGoalGidSetMetricCurrentValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidSetMetricCurrentValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['setMetricCurrentValue']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['setMetricCurrentValue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .goals(params)
          .setMetricCurrentValue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGoalsGoalGidAddFollowersKey() {
  return ['goals', '/goals/{goal_gid}/addFollowers', 'POST'] as const
}

export function usePostGoalsGoalGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidAddFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['addFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['addFollowers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.goals(params).addFollowers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGoalsGoalGidRemoveFollowersKey() {
  return ['goals', '/goals/{goal_gid}/removeFollowers', 'POST'] as const
}

export function usePostGoalsGoalGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidRemoveFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['removeFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['removeFollowers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .goals(params)
          .removeFollowers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoalsGoalGidParentGoalsKey(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/parentGoals', params, keyArgs] as const
}

export function useGetGoalsGoalGidParentGoals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidParentGoalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).parentGoals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoalsGoalGidParentGoals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['parentGoals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidParentGoalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['parentGoals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).parentGoals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGoalsGoalGidAddCustomFieldSettingKey() {
  return ['goals', '/goals/{goal_gid}/addCustomFieldSetting', 'POST'] as const
}

export function usePostGoalsGoalGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidAddCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['addCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['addCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .goals(params)
          .addCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGoalsGoalGidRemoveCustomFieldSettingKey() {
  return ['goals', '/goals/{goal_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function usePostGoalsGoalGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidRemoveCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.goals>['removeCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .goals(params)
          .removeCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobsJobGidKey(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/{job_gid}', params, keyArgs] as const
}

export function useGetJobsJobGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMembershipsKey(options?: Parameters<typeof client.memberships.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memberships', '/memberships', keyArgs] as const
}

export function useGetMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.memberships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMembershipsKey() {
  return ['memberships', '/memberships', 'POST'] as const
}

export function usePostMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.memberships.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.memberships.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.memberships.post>[0]
      options?: Parameters<typeof client.memberships.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.memberships.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.memberships.post>[0]
        options?: Parameters<typeof client.memberships.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.memberships.post>[0]
            options?: Parameters<typeof client.memberships.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMembershipsMembershipGidKey(
  params: Parameters<typeof client.memberships>[0],
) {
  return ['memberships', '/memberships/{membership_gid}', params] as const
}

export function useGetMembershipsMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembershipsMembershipGidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMembershipsMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMembershipsMembershipGidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMembershipsMembershipGidKey() {
  return ['memberships', '/memberships/{membership_gid}', 'PUT'] as const
}

export function usePutMembershipsMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMembershipsMembershipGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.memberships(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMembershipsMembershipGidKey() {
  return ['memberships', '/memberships/{membership_gid}', 'DELETE'] as const
}

export function useDeleteMembershipsMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMembershipsMembershipGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.memberships(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserGidNotificationsKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/notifications', params, keyArgs] as const
}

export function useGetUsersUserGidNotifications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidNotificationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGidNotifications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.users>['notifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidNotificationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserGidNotificationsMarkReadKey() {
  return ['users', '/users/{user_gid}/notifications/markRead', 'POST'] as const
}

export function usePostUsersUserGidNotificationsMarkRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['notifications']['markRead']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.users>['notifications']['markRead']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserGidNotificationsMarkReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markRead']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['notifications']['markRead']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.users>['notifications']['markRead']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.users>['notifications']['markRead']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['notifications']['markRead']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .notifications.markRead.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserGidNotificationsMarkUnreadKey() {
  return ['users', '/users/{user_gid}/notifications/markUnread', 'POST'] as const
}

export function usePostUsersUserGidNotificationsMarkUnread<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['notifications']['markUnread']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.users>['notifications']['markUnread']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserGidNotificationsMarkUnreadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['notifications']['markUnread']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['notifications']['markUnread']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.users>['notifications']['markUnread']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.users>['notifications']['markUnread']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.users>['notifications']['markUnread']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .notifications.markUnread.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOooEntriesOooEntryGidKey(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', params, keyArgs] as const
}

export function useGetOooEntriesOooEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOooEntriesOooEntryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ooo_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOooEntriesOooEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ooo_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOooEntriesOooEntryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ooo_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOooEntriesOooEntryGidKey() {
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', 'PUT'] as const
}

export function usePutOooEntriesOooEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ooo_entries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ooo_entries>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOooEntriesOooEntryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ooo_entries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ooo_entries>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ooo_entries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ooo_entries>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ooo_entries(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOooEntriesOooEntryGidKey() {
  return ['ooo_entries', '/ooo_entries/{ooo_entry_gid}', 'DELETE'] as const
}

export function useDeleteOooEntriesOooEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ooo_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOooEntriesOooEntryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ooo_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ooo_entries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ooo_entries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOooEntriesKey(options: Parameters<typeof client.ooo_entries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ooo_entries', '/ooo_entries', keyArgs] as const
}

export function useGetOooEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ooo_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOooEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ooo_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOooEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ooo_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOooEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ooo_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ooo_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOooEntriesKey() {
  return ['ooo_entries', '/ooo_entries', 'POST'] as const
}

export function usePostOooEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.ooo_entries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ooo_entries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ooo_entries.post>[0]
      options?: Parameters<typeof client.ooo_entries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOooEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ooo_entries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ooo_entries.post>[0]
        options?: Parameters<typeof client.ooo_entries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ooo_entries.post>[0]
            options?: Parameters<typeof client.ooo_entries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ooo_entries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationExportsKey() {
  return ['organization_exports', '/organization_exports', 'POST'] as const
}

export function usePostOrganizationExports<
  TError = Exclude<Awaited<ReturnType<typeof client.organization_exports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization_exports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization_exports.post>[0]
      options?: Parameters<typeof client.organization_exports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization_exports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization_exports.post>[0]
        options?: Parameters<typeof client.organization_exports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization_exports.post>[0]
            options?: Parameters<typeof client.organization_exports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization_exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationExportsOrganizationExportGidKey(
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

export function useGetOrganizationExportsOrganizationExportGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationExportsOrganizationExportGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_exports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationExportsOrganizationExportGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization_exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization_exports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationExportsOrganizationExportGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization_exports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization_exports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortfolioMembershipsKey(
  options?: Parameters<typeof client.portfolio_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolio_memberships', '/portfolio_memberships', keyArgs] as const
}

export function useGetPortfolioMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolio_memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.portfolio_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfolioMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolio_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfolioMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolio_memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.portfolio_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfolioMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.portfolio_memberships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolio_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortfolioMembershipsPortfolioMembershipGidKey(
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

export function useGetPortfolioMembershipsPortfolioMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfolioMembershipsPortfolioMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolio_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfolioMembershipsPortfolioMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolio_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolio_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfolioMembershipsPortfolioMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolio_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolio_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortfoliosPortfolioGidPortfolioMembershipsKey(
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

export function useGetPortfoliosPortfolioGidPortfolioMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidPortfolioMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .portfolios(params)
          .portfolio_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfoliosPortfolioGidPortfolioMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidPortfolioMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['portfolio_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .portfolios(params)
          .portfolio_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortfoliosKey(options: Parameters<typeof client.portfolios.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios', keyArgs] as const
}

export function useGetPortfolios<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.portfolios.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfolios<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.portfolios.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.portfolios.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPortfoliosKey() {
  return ['portfolios', '/portfolios', 'POST'] as const
}

export function usePostPortfolios<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolios.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolios.post>[0]
      options?: Parameters<typeof client.portfolios.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.portfolios.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolios.post>[0]
        options?: Parameters<typeof client.portfolios.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolios.post>[0]
            options?: Parameters<typeof client.portfolios.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolios.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPortfoliosPortfolioGidKey(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios/{portfolio_gid}', params, keyArgs] as const
}

export function useGetPortfoliosPortfolioGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolios(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfoliosPortfolioGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolios(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPortfoliosPortfolioGidKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}', 'PUT'] as const
}

export function usePutPortfoliosPortfolioGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPortfoliosPortfolioGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portfolios>['put']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolios(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePortfoliosPortfolioGidKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}', 'DELETE'] as const
}

export function useDeletePortfoliosPortfolioGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePortfoliosPortfolioGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.portfolios>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolios(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPortfoliosPortfolioGidItemsKey(
  params: Parameters<typeof client.portfolios>[0],
  options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portfolios', '/portfolios/{portfolio_gid}/items', params, keyArgs] as const
}

export function useGetPortfoliosPortfolioGidItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolios(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfoliosPortfolioGidItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portfolios>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portfolios(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidAddItemKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addItem', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidAddItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidAddItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['addItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['addItem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolios(params).addItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidRemoveItemKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeItem', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidRemoveItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidRemoveItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeItem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['removeItem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .portfolios(params)
          .removeItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidAddCustomFieldSettingKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addCustomFieldSetting', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidAddCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.portfolios>['addCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .portfolios(params)
          .addCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidRemoveCustomFieldSettingKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidRemoveCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.portfolios>['removeCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .portfolios(params)
          .removeCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidAddMembersKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/addMembers', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidAddMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidAddMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['addMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['addMembers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .portfolios(params)
          .addMembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidRemoveMembersKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/removeMembers', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidRemoveMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidRemoveMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['removeMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['removeMembers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .portfolios(params)
          .removeMembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfoliosPortfolioGidDuplicateKey() {
  return ['portfolios', '/portfolios/{portfolio_gid}/duplicate', 'POST'] as const
}

export function usePostPortfoliosPortfolioGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfoliosPortfolioGidDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portfolios>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portfolios>['duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .portfolios(params)
          .duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectBriefsProjectBriefGidKey(
  params: Parameters<typeof client.project_briefs>[0],
  options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_briefs', '/project_briefs/{project_brief_gid}', params, keyArgs] as const
}

export function useGetProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectBriefsProjectBriefGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_briefs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_briefs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectBriefsProjectBriefGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_briefs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectBriefsProjectBriefGidKey() {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', 'PUT'] as const
}

export function usePutProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectBriefsProjectBriefGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.project_briefs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.project_briefs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project_briefs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectBriefsProjectBriefGidKey() {
  return ['project_briefs', '/project_briefs/{project_brief_gid}', 'DELETE'] as const
}

export function useDeleteProjectBriefsProjectBriefGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_briefs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectBriefsProjectBriefGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_briefs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project_briefs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project_briefs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidProjectBriefsKey() {
  return ['projects', '/projects/{project_gid}/project_briefs', 'POST'] as const
}

export function usePostProjectsProjectGidProjectBriefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidProjectBriefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_briefs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['project_briefs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .project_briefs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectMembershipsProjectMembershipGidKey(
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

export function useGetProjectMembershipsProjectMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectMembershipsProjectMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectMembershipsProjectMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectMembershipsProjectMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectGidProjectMembershipsKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/project_memberships', params, keyArgs] as const
}

export function useGetProjectsProjectGidProjectMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidProjectMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).project_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidProjectMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['project_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidProjectMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).project_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectPortfolioSettingsProjectPortfolioSettingGidKey(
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

export function useGetProjectPortfolioSettingsProjectPortfolioSettingGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectPortfolioSettingsProjectPortfolioSettingGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_portfolio_settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectPortfolioSettingsProjectPortfolioSettingGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectPortfolioSettingsProjectPortfolioSettingGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_portfolio_settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectPortfolioSettingsProjectPortfolioSettingGidKey() {
  return [
    'project_portfolio_settings',
    '/project_portfolio_settings/{project_portfolio_setting_gid}',
    'PUT',
  ] as const
}

export function usePutProjectPortfolioSettingsProjectPortfolioSettingGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_portfolio_settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectPortfolioSettingsProjectPortfolioSettingGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_portfolio_settings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.project_portfolio_settings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project_portfolio_settings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidProjectPortfolioSettingsKey(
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

export function useGetProjectsProjectGidProjectPortfolioSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidProjectPortfolioSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .project_portfolio_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidProjectPortfolioSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidProjectPortfolioSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.projects>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .project_portfolio_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortfoliosPortfolioGidProjectPortfolioSettingsKey(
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

export function useGetPortfoliosPortfolioGidProjectPortfolioSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidProjectPortfolioSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .portfolios(params)
          .project_portfolio_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortfoliosPortfolioGidProjectPortfolioSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.portfolios>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortfoliosPortfolioGidProjectPortfolioSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.portfolios>['project_portfolio_settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .portfolios(params)
          .project_portfolio_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectStatusesProjectStatusGidKey(
  params: Parameters<typeof client.project_statuses>[0],
  options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_statuses', '/project_statuses/{project_status_gid}', params, keyArgs] as const
}

export function useGetProjectStatusesProjectStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectStatusesProjectStatusGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectStatusesProjectStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectStatusesProjectStatusGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectStatusesProjectStatusGidKey() {
  return ['project_statuses', '/project_statuses/{project_status_gid}', 'DELETE'] as const
}

export function useDeleteProjectStatusesProjectStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectStatusesProjectStatusGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project_statuses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project_statuses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidProjectStatusesKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/project_statuses', params, keyArgs] as const
}

export function useGetProjectsProjectGidProjectStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidProjectStatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).project_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidProjectStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidProjectStatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).project_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectGidProjectStatusesKey() {
  return ['projects', '/projects/{project_gid}/project_statuses', 'POST'] as const
}

export function usePostProjectsProjectGidProjectStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidProjectStatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['project_statuses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['project_statuses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .project_statuses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectTemplatesProjectTemplateGidKey(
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

export function useGetProjectTemplatesProjectTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectTemplatesProjectTemplateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectTemplatesProjectTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.project_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectTemplatesProjectTemplateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectTemplatesProjectTemplateGidKey() {
  return ['project_templates', '/project_templates/{project_template_gid}', 'DELETE'] as const
}

export function useDeleteProjectTemplatesProjectTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project_templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectTemplatesProjectTemplateGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.project_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.project_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.project_templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.project_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project_templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.project_templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectTemplatesKey(
  options?: Parameters<typeof client.project_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project_templates', '/project_templates', keyArgs] as const
}

export function useGetProjectTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.project_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.project_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.project_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.project_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.project_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamsTeamGidProjectTemplatesKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/project_templates', params, keyArgs] as const
}

export function useGetTeamsTeamGidProjectTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidProjectTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).project_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamGidProjectTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['project_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidProjectTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['project_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).project_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectTemplatesProjectTemplateGidInstantiateProjectKey() {
  return [
    'project_templates',
    '/project_templates/{project_template_gid}/instantiateProject',
    'POST',
  ] as const
}

export function usePostProjectTemplatesProjectTemplateGidInstantiateProject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.project_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.project_templates>['instantiateProject']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.project_templates>['instantiateProject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectTemplatesProjectTemplateGidInstantiateProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.project_templates>['instantiateProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.project_templates>['instantiateProject']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.project_templates>['instantiateProject']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.project_templates>['instantiateProject']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.project_templates>['instantiateProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .project_templates(params)
          .instantiateProject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function useGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.projects.post>[0]
        options?: Parameters<typeof client.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}', params, keyArgs] as const
}

export function useGetProjectsProjectGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectGidKey() {
  return ['projects', '/projects/{project_gid}', 'PUT'] as const
}

export function usePutProjectsProjectGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectGidKey() {
  return ['projects', '/projects/{project_gid}', 'DELETE'] as const
}

export function useDeleteProjectsProjectGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidDuplicateKey() {
  return ['projects', '/projects/{project_gid}/duplicate', 'POST'] as const
}

export function usePostProjectsProjectGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidProjectsKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/projects', params, keyArgs] as const
}

export function useGetTasksTaskGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamsTeamGidProjectsKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/projects', params, keyArgs] as const
}

export function useGetTeamsTeamGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamsTeamGidProjectsKey() {
  return ['teams', '/teams/{team_gid}/projects', 'POST'] as const
}

export function usePostTeamsTeamGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsTeamGidProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidProjectsKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/projects', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceGidProjectsKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/projects', 'POST'] as const
}

export function usePostWorkspacesWorkspaceGidProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceGidProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidProjectsSearchKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/projects/search', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidProjectsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidProjectsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).projects.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidProjectsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['projects']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidProjectsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['projects']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).projects.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectGidAddCustomFieldSettingKey() {
  return ['projects', '/projects/{project_gid}/addCustomFieldSetting', 'POST'] as const
}

export function usePostProjectsProjectGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidAddCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['addCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['addCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .addCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidRemoveCustomFieldSettingKey() {
  return ['projects', '/projects/{project_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function usePostProjectsProjectGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidRemoveCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['removeCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .removeCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidTaskCountsKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/task_counts', params, keyArgs] as const
}

export function useGetProjectsProjectGidTaskCounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidTaskCountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).task_counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidTaskCounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['task_counts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidTaskCountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['task_counts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).task_counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectGidAddMembersKey() {
  return ['projects', '/projects/{project_gid}/addMembers', 'POST'] as const
}

export function usePostProjectsProjectGidAddMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidAddMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['addMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['addMembers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).addMembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidRemoveMembersKey() {
  return ['projects', '/projects/{project_gid}/removeMembers', 'POST'] as const
}

export function usePostProjectsProjectGidRemoveMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidRemoveMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['removeMembers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['removeMembers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .removeMembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidAddFollowersKey() {
  return ['projects', '/projects/{project_gid}/addFollowers', 'POST'] as const
}

export function usePostProjectsProjectGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidAddFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['addFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['addFollowers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .addFollowers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidRemoveFollowersKey() {
  return ['projects', '/projects/{project_gid}/removeFollowers', 'POST'] as const
}

export function usePostProjectsProjectGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidRemoveFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['removeFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['removeFollowers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .removeFollowers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidSaveAsTemplateKey() {
  return ['projects', '/projects/{project_gid}/saveAsTemplate', 'POST'] as const
}

export function usePostProjectsProjectGidSaveAsTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidSaveAsTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['saveAsTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['saveAsTemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .saveAsTemplate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidRollupKey() {
  return ['projects', '/projects/{project_gid}/rollup', 'POST'] as const
}

export function usePostProjectsProjectGidRollup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidRollupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['rollup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['rollup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).rollup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRatesKey(options?: Parameters<typeof client.rates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rates', '/rates', keyArgs] as const
}

export function useGetRates<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRatesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRates<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRatesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRatesKey() {
  return ['rates', '/rates', 'POST'] as const
}

export function usePostRates<
  TError = Exclude<Awaited<ReturnType<typeof client.rates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rates.post>[0]
      options?: Parameters<typeof client.rates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rates.post>[0]
        options?: Parameters<typeof client.rates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rates.post>[0]
            options?: Parameters<typeof client.rates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRatesRateGidKey(
  params: Parameters<typeof client.rates>[0],
  options?: Parameters<ReturnType<typeof client.rates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rates', '/rates/{rate_gid}', params, keyArgs] as const
}

export function useGetRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRatesRateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRatesRateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRatesRateGidKey() {
  return ['rates', '/rates/{rate_gid}', 'PUT'] as const
}

export function usePutRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.rates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRatesRateGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rates>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.rates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.rates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRatesRateGidKey() {
  return ['rates', '/rates/{rate_gid}', 'DELETE'] as const
}

export function useDeleteRatesRateGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.rates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRatesRateGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReactionsKey(options: Parameters<typeof client.reactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reactions', '/reactions', keyArgs] as const
}

export function useGetReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.reactions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.reactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.reactions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.reactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesTableGidRecordsKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/records', params, keyArgs] as const
}

export function useGetTablesTableGidRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tables(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesTableGidRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tables(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidRecordsSearchKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/records/search', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidRecordsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidRecordsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).records.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidRecordsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['records']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidRecordsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['records']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).records.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecordsKey() {
  return ['records', '/records', 'POST'] as const
}

export function usePostRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.records.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.records.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.records.post>[0]
      options?: Parameters<typeof client.records.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.records.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.records.post>[0]
        options?: Parameters<typeof client.records.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.records.post>[0]
            options?: Parameters<typeof client.records.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.records.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecordsRecordGidKey(
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records/{record_gid}', params, keyArgs] as const
}

export function useGetRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordsRecordGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.records(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.records>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordsRecordGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.records(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecordsRecordGidKey() {
  return ['records', '/records/{record_gid}', 'PUT'] as const
}

export function usePutRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.records>['put']>[0]
        options?: Parameters<ReturnType<typeof client.records>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecordsRecordGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.records>['put']>[0]
        options?: Parameters<ReturnType<typeof client.records>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.records>['put']>[0]
            options?: Parameters<ReturnType<typeof client.records>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.records(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRecordsRecordGidKey() {
  return ['records', '/records/{record_gid}', 'DELETE'] as const
}

export function useDeleteRecordsRecordGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.records>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.records>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecordsRecordGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.records>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.records>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.records>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.records>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.records(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRolesKey(options: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function useGetRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRolesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRolesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRolesKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roles.post>[0]
        options?: Parameters<typeof client.roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRolesRoleGidKey(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{role_gid}', params, keyArgs] as const
}

export function useGetRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRolesRoleGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRolesRoleGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRolesRoleGidKey() {
  return ['roles', '/roles/{role_gid}', 'PUT'] as const
}

export function usePutRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRolesRoleGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRolesRoleGidKey() {
  return ['roles', '/roles/{role_gid}', 'DELETE'] as const
}

export function useDeleteRolesRoleGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRolesRoleGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.roles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRuleTriggersRuleTriggerGidRunKey() {
  return ['rule_triggers', '/rule_triggers/{rule_trigger_gid}/run', 'POST'] as const
}

export function usePostRuleTriggersRuleTriggerGidRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rule_triggers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRuleTriggersRuleTriggerGidRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rule_triggers>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.rule_triggers>['run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rule_triggers(params).run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSectionsSectionGidKey(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{section_gid}', params, keyArgs] as const
}

export function useGetSectionsSectionGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSectionsSectionGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSectionsSectionGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSectionsSectionGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSectionsSectionGidKey() {
  return ['sections', '/sections/{section_gid}', 'PUT'] as const
}

export function usePutSectionsSectionGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sections>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSectionsSectionGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sections>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sections>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sections>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sections(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSectionsSectionGidKey() {
  return ['sections', '/sections/{section_gid}', 'DELETE'] as const
}

export function useDeleteSectionsSectionGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSectionsSectionGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidSectionsKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/sections', params, keyArgs] as const
}

export function useGetProjectsProjectGidSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidSectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['sections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidSectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectGidSectionsKey() {
  return ['projects', '/projects/{project_gid}/sections', 'POST'] as const
}

export function usePostProjectsProjectGidSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidSectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['sections']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['sections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).sections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSectionsSectionGidAddTaskKey() {
  return ['sections', '/sections/{section_gid}/addTask', 'POST'] as const
}

export function usePostSectionsSectionGidAddTask<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSectionsSectionGidAddTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['addTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sections>['addTask']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sections(params).addTask.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectGidSectionsInsertKey() {
  return ['projects', '/projects/{project_gid}/sections/insert', 'POST'] as const
}

export function usePostProjectsProjectGidSectionsInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectGidSectionsInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['sections']['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['sections']['insert']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['sections']['insert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .sections.insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStatusUpdatesStatusUpdateGidKey(
  params: Parameters<typeof client.status_updates>[0],
  options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status_updates', '/status_updates/{status_update_gid}', params, keyArgs] as const
}

export function useGetStatusUpdatesStatusUpdateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatusUpdatesStatusUpdateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status_updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatusUpdatesStatusUpdateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.status_updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatusUpdatesStatusUpdateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.status_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status_updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteStatusUpdatesStatusUpdateGidKey() {
  return ['status_updates', '/status_updates/{status_update_gid}', 'DELETE'] as const
}

export function useDeleteStatusUpdatesStatusUpdateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.status_updates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStatusUpdatesStatusUpdateGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.status_updates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.status_updates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.status_updates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.status_updates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStatusUpdatesKey(options: Parameters<typeof client.status_updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status_updates', '/status_updates', keyArgs] as const
}

export function useGetStatusUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.status_updates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatusUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status_updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatusUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.status_updates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatusUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.status_updates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status_updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStatusUpdatesKey() {
  return ['status_updates', '/status_updates', 'POST'] as const
}

export function usePostStatusUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.status_updates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.status_updates.post>[0]
      options?: Parameters<typeof client.status_updates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatusUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.status_updates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.status_updates.post>[0]
        options?: Parameters<typeof client.status_updates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.status_updates.post>[0]
            options?: Parameters<typeof client.status_updates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.status_updates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoriesStoryGidKey(
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stories', '/stories/{story_gid}', params, keyArgs] as const
}

export function useGetStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoriesStoryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoriesStoryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutStoriesStoryGidKey() {
  return ['stories', '/stories/{story_gid}', 'PUT'] as const
}

export function usePutStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStoriesStoryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.stories>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stories(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoriesStoryGidKey() {
  return ['stories', '/stories/{story_gid}', 'DELETE'] as const
}

export function useDeleteStoriesStoryGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoriesStoryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.stories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stories(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidStoriesKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/stories', params, keyArgs] as const
}

export function useGetTasksTaskGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidStoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).stories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['stories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidStoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).stories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskGidStoriesKey() {
  return ['tasks', '/tasks/{task_gid}/stories', 'POST'] as const
}

export function usePostTasksTaskGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidStoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['stories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['stories']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).stories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecordsRecordGidStoriesKey(
  params: Parameters<typeof client.records>[0],
  options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records/{record_gid}/stories', params, keyArgs] as const
}

export function useGetRecordsRecordGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordsRecordGidStoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.records(params).stories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecordsRecordGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.records>['stories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordsRecordGidStoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.records(params).stories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecordsRecordGidStoriesKey() {
  return ['records', '/records/{record_gid}/stories', 'POST'] as const
}

export function usePostRecordsRecordGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.records>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.records>['stories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.records>['stories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecordsRecordGidStoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.records>['stories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.records>['stories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.records>['stories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.records>['stories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.records>['stories']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.records(params).stories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGoalsGoalGidStoriesKey(
  params: Parameters<typeof client.goals>[0],
  options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals/{goal_gid}/stories', params, keyArgs] as const
}

export function useGetGoalsGoalGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidStoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).stories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGoalsGoalGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.goals>['stories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGoalsGoalGidStoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.goals(params).stories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGoalsGoalGidStoriesKey() {
  return ['goals', '/goals/{goal_gid}/stories', 'POST'] as const
}

export function usePostGoalsGoalGidStories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.goals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['stories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['stories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGoalsGoalGidStoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.goals>['stories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.goals>['stories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.goals>['stories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.goals>['stories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.goals>['stories']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.goals(params).stories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidTablesKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tables', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidTables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidTables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['tables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTablesKey() {
  return ['tables', '/tables', 'POST'] as const
}

export function usePostTables<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tables.post>[0]
      options?: Parameters<typeof client.tables.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tables.post>[0]
        options?: Parameters<typeof client.tables.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tables.post>[0]
            options?: Parameters<typeof client.tables.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTablesTableGidKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}', params, keyArgs] as const
}

export function useGetTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTablesTableGidKey() {
  return ['tables', '/tables/{table_gid}', 'PUT'] as const
}

export function usePutTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tables>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTablesTableGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tables>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tables>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tables>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tables(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTablesTableGidKey() {
  return ['tables', '/tables/{table_gid}', 'DELETE'] as const
}

export function useDeleteTablesTableGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTablesTableGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTablesTableGidAddCustomFieldSettingKey() {
  return ['tables', '/tables/{table_gid}/addCustomFieldSetting', 'POST'] as const
}

export function usePostTablesTableGidAddCustomFieldSetting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTablesTableGidAddCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tables>['addCustomFieldSetting']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tables>['addCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tables(params)
          .addCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTablesTableGidRemoveCustomFieldSettingKey() {
  return ['tables', '/tables/{table_gid}/removeCustomFieldSetting', 'POST'] as const
}

export function usePostTablesTableGidRemoveCustomFieldSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTablesTableGidRemoveCustomFieldSettingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tables>['removeCustomFieldSetting']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tables(params)
          .removeCustomFieldSetting.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTablesTableGidGetCustomFieldSettingsKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/getCustomFieldSettings', params, keyArgs] as const
}

export function useGetTablesTableGidGetCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidGetCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tables(params)
          .getCustomFieldSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesTableGidGetCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidGetCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['getCustomFieldSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .tables(params)
          .getCustomFieldSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTablesTableGidCustomFieldSettingsKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{table_gid}/custom_field_settings', params, keyArgs] as const
}

export function useGetTablesTableGidCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tables(params).custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTablesTableGidCustomFieldSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tables>['custom_field_settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTablesTableGidCustomFieldSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tables>['custom_field_settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tables(params).custom_field_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function useGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.post>[0]
        options?: Parameters<typeof client.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsTagGidKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag_gid}', params, keyArgs] as const
}

export function useGetTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsTagGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsTagGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTagsTagGidKey() {
  return ['tags', '/tags/{tag_gid}', 'PUT'] as const
}

export function usePutTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTagsTagGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTagsTagGidKey() {
  return ['tags', '/tags/{tag_gid}', 'DELETE'] as const
}

export function useDeleteTagsTagGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTagsTagGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidTagsKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/tags', params, keyArgs] as const
}

export function useGetTasksTaskGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidTagsKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tags', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceGidTagsKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/tags', 'POST'] as const
}

export function usePostWorkspacesWorkspaceGidTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceGidTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaskTemplatesKey(options?: Parameters<typeof client.task_templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_templates', '/task_templates', keyArgs] as const
}

export function useGetTaskTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.task_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.task_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaskTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.task_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaskTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.task_templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.task_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaskTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.task_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.task_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTaskTemplatesTaskTemplateGidKey(
  params: Parameters<typeof client.task_templates>[0],
  options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_templates', '/task_templates/{task_template_gid}', params, keyArgs] as const
}

export function useGetTaskTemplatesTaskTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaskTemplatesTaskTemplateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.task_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaskTemplatesTaskTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.task_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaskTemplatesTaskTemplateGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.task_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTaskTemplatesTaskTemplateGidKey() {
  return ['task_templates', '/task_templates/{task_template_gid}', 'DELETE'] as const
}

export function useDeleteTaskTemplatesTaskTemplateGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.task_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.task_templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTaskTemplatesTaskTemplateGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.task_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.task_templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.task_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.task_templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.task_templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTaskTemplatesTaskTemplateGidInstantiateTaskKey() {
  return ['task_templates', '/task_templates/{task_template_gid}/instantiateTask', 'POST'] as const
}

export function usePostTaskTemplatesTaskTemplateGidInstantiateTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[0]
        options?: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaskTemplatesTaskTemplateGidInstantiateTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.task_templates>['instantiateTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[0]
        options?: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.task_templates>['instantiateTask']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.task_templates>['instantiateTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .task_templates(params)
          .instantiateTask.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function useGetTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tasks.post>[0]
        options?: Parameters<typeof client.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tasks.post>[0]
            options?: Parameters<typeof client.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}', params, keyArgs] as const
}

export function useGetTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksTaskGidKey() {
  return ['tasks', '/tasks/{task_gid}', 'PUT'] as const
}

export function usePutTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksTaskGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksTaskGidKey() {
  return ['tasks', '/tasks/{task_gid}', 'DELETE'] as const
}

export function useDeleteTasksTaskGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksTaskGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidDuplicateKey() {
  return ['tasks', '/tasks/{task_gid}/duplicate', 'POST'] as const
}

export function usePostTasksTaskGidDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectGidTasksKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_gid}/tasks', params, keyArgs] as const
}

export function useGetProjectsProjectGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSectionsSectionGidTasksKey(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{section_gid}/tasks', params, keyArgs] as const
}

export function useGetSectionsSectionGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSectionsSectionGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sections(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSectionsSectionGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sections>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSectionsSectionGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sections>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sections(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsTagGidTasksKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tag_gid}/tasks', params, keyArgs] as const
}

export function useGetTagsTagGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsTagGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsTagGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsTagGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserTaskListsUserTaskListGidTasksKey(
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

export function useGetUserTaskListsUserTaskListGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserTaskListsUserTaskListGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_task_lists(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserTaskListsUserTaskListGidTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_task_lists>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserTaskListsUserTaskListGidTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_task_lists(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTasksTaskGidSubtasksKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/subtasks', params, keyArgs] as const
}

export function useGetTasksTaskGidSubtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidSubtasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).subtasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidSubtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidSubtasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).subtasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskGidSubtasksKey() {
  return ['tasks', '/tasks/{task_gid}/subtasks', 'POST'] as const
}

export function usePostTasksTaskGidSubtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidSubtasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['subtasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['subtasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).subtasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidSetParentKey() {
  return ['tasks', '/tasks/{task_gid}/setParent', 'POST'] as const
}

export function usePostTasksTaskGidSetParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidSetParentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['setParent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['setParent']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).setParent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidDependenciesKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/dependencies', params, keyArgs] as const
}

export function useGetTasksTaskGidDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidDependenciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['dependencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidDependenciesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskGidAddDependenciesKey() {
  return ['tasks', '/tasks/{task_gid}/addDependencies', 'POST'] as const
}

export function usePostTasksTaskGidAddDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidAddDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addDependencies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .addDependencies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidRemoveDependenciesKey() {
  return ['tasks', '/tasks/{task_gid}/removeDependencies', 'POST'] as const
}

export function usePostTasksTaskGidRemoveDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidRemoveDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeDependencies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .removeDependencies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidDependentsKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/dependents', params, keyArgs] as const
}

export function useGetTasksTaskGidDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidDependentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).dependents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['dependents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidDependentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['dependents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).dependents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskGidAddDependentsKey() {
  return ['tasks', '/tasks/{task_gid}/addDependents', 'POST'] as const
}

export function usePostTasksTaskGidAddDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidAddDependentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addDependents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addDependents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).addDependents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidRemoveDependentsKey() {
  return ['tasks', '/tasks/{task_gid}/removeDependents', 'POST'] as const
}

export function usePostTasksTaskGidRemoveDependents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidRemoveDependentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeDependents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeDependents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .removeDependents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidAddProjectKey() {
  return ['tasks', '/tasks/{task_gid}/addProject', 'POST'] as const
}

export function usePostTasksTaskGidAddProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidAddProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addProject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).addProject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidRemoveProjectKey() {
  return ['tasks', '/tasks/{task_gid}/removeProject', 'POST'] as const
}

export function usePostTasksTaskGidRemoveProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidRemoveProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeProject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).removeProject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidAddTagKey() {
  return ['tasks', '/tasks/{task_gid}/addTag', 'POST'] as const
}

export function usePostTasksTaskGidAddTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidAddTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addTag']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addTag']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).addTag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidRemoveTagKey() {
  return ['tasks', '/tasks/{task_gid}/removeTag', 'POST'] as const
}

export function usePostTasksTaskGidRemoveTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidRemoveTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeTag']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeTag']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).removeTag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidAddFollowersKey() {
  return ['tasks', '/tasks/{task_gid}/addFollowers', 'POST'] as const
}

export function usePostTasksTaskGidAddFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidAddFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['addFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['addFollowers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).addFollowers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidRemoveFollowersKey() {
  return ['tasks', '/tasks/{task_gid}/removeFollowers', 'POST'] as const
}

export function usePostTasksTaskGidRemoveFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidRemoveFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['removeFollowers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['removeFollowers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .removeFollowers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksTaskGidRollupKey() {
  return ['tasks', '/tasks/{task_gid}/rollup', 'POST'] as const
}

export function usePostTasksTaskGidRollup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidRollupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['rollup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['rollup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks(params).rollup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidTasksCustomIdCustomIdKey(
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

export function useGetWorkspacesWorkspaceGidTasksCustomIdCustomId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTasksCustomIdCustomIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .tasks.custom_id(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidTasksCustomIdCustomId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTasksCustomIdCustomIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workspaces>['tasks']['custom_id']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .tasks.custom_id(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidTasksSearchKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/tasks/search', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidTasksSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTasksSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).tasks.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidTasksSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['tasks']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTasksSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['tasks']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).tasks.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamMembershipsTeamMembershipGidKey(
  params: Parameters<typeof client.team_memberships>[0],
  options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team_memberships', '/team_memberships/{team_membership_gid}', params, keyArgs] as const
}

export function useGetTeamMembershipsTeamMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamMembershipsTeamMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamMembershipsTeamMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.team_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamMembershipsTeamMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamMembershipsKey(
  options?: Parameters<typeof client.team_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team_memberships', '/team_memberships', keyArgs] as const
}

export function useGetTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamsTeamGidTeamMembershipsKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/team_memberships', params, keyArgs] as const
}

export function useGetTeamsTeamGidTeamMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidTeamMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamGidTeamMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['team_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidTeamMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserGidTeamMembershipsKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/team_memberships', params, keyArgs] as const
}

export function useGetUsersUserGidTeamMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidTeamMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGidTeamMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.users>['team_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidTeamMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['team_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamsKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.teams.post>[0]
        options?: Parameters<typeof client.teams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsTeamGidKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}', params, keyArgs] as const
}

export function useGetTeamsTeamGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTeamsTeamGidKey() {
  return ['teams', '/teams/{team_gid}', 'PUT'] as const
}

export function usePutTeamsTeamGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamsTeamGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidTeamsKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/teams', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTeamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTeamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserGidTeamsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/teams', params, keyArgs] as const
}

export function useGetUsersUserGidTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidTeamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGidTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['teams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidTeamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['teams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamsTeamGidAddUserKey() {
  return ['teams', '/teams/{team_gid}/addUser', 'POST'] as const
}

export function usePostTeamsTeamGidAddUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsTeamGidAddUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['addUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['addUser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).addUser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTeamsTeamGidRemoveUserKey() {
  return ['teams', '/teams/{team_gid}/removeUser', 'POST'] as const
}

export function usePostTeamsTeamGidRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsTeamGidRemoveUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['removeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['removeUser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).removeUser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimePeriodsTimePeriodGidKey(
  params: Parameters<typeof client.time_periods>[0],
  options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods/{time_period_gid}', params, keyArgs] as const
}

export function useGetTimePeriodsTimePeriodGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimePeriodsTimePeriodGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_periods(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimePeriodsTimePeriodGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_periods>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.time_periods>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimePeriodsTimePeriodGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_periods>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_periods(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTimePeriodsKey(options: Parameters<typeof client.time_periods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_periods', '/time_periods', keyArgs] as const
}

export function useGetTimePeriods<
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.time_periods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimePeriodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_periods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimePeriods<
  TError = Exclude<Awaited<ReturnType<typeof client.time_periods.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.time_periods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimePeriodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.time_periods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_periods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTimeTrackingCategoriesTimeTrackingCategoryGidKey(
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

export function useGetTimeTrackingCategoriesTimeTrackingCategoryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingCategoriesTimeTrackingCategoryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_categories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimeTrackingCategoriesTimeTrackingCategoryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.time_tracking_categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingCategoriesTimeTrackingCategoryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_categories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTimeTrackingCategoriesTimeTrackingCategoryGidKey() {
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}',
    'PUT',
  ] as const
}

export function usePutTimeTrackingCategoriesTimeTrackingCategoryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTimeTrackingCategoriesTimeTrackingCategoryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_categories>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .time_tracking_categories(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTimeTrackingCategoriesTimeTrackingCategoryGidKey() {
  return [
    'time_tracking_categories',
    '/time_tracking_categories/{time_tracking_category_gid}',
    'DELETE',
  ] as const
}

export function useDeleteTimeTrackingCategoriesTimeTrackingCategoryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTimeTrackingCategoriesTimeTrackingCategoryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_categories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .time_tracking_categories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesKey(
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

export function useGetTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .time_tracking_categories(params)
          .time_tracking_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.time_tracking_categories>['time_tracking_entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .time_tracking_categories(params)
          .time_tracking_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTimeTrackingCategoriesKey(
  options: Parameters<typeof client.time_tracking_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_tracking_categories', '/time_tracking_categories', keyArgs] as const
}

export function useGetTimeTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.time_tracking_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimeTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.time_tracking_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.time_tracking_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTimeTrackingCategoriesKey() {
  return ['time_tracking_categories', '/time_tracking_categories', 'POST'] as const
}

export function usePostTimeTrackingCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_categories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.time_tracking_categories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.time_tracking_categories.post>[0]
      options?: Parameters<typeof client.time_tracking_categories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimeTrackingCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.time_tracking_categories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.time_tracking_categories.post>[0]
        options?: Parameters<typeof client.time_tracking_categories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.time_tracking_categories.post>[0]
            options?: Parameters<typeof client.time_tracking_categories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.time_tracking_categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskGidTimeTrackingEntriesKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{task_gid}/time_tracking_entries', params, keyArgs] as const
}

export function useGetTasksTaskGidTimeTrackingEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidTimeTrackingEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).time_tracking_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskGidTimeTrackingEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksTaskGidTimeTrackingEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).time_tracking_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksTaskGidTimeTrackingEntriesKey() {
  return ['tasks', '/tasks/{task_gid}/time_tracking_entries', 'POST'] as const
}

export function usePostTasksTaskGidTimeTrackingEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksTaskGidTimeTrackingEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks>['time_tracking_entries']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tasks>['time_tracking_entries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .tasks(params)
          .time_tracking_entries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimeTrackingEntriesTimeTrackingEntryGidKey(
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

export function useGetTimeTrackingEntriesTimeTrackingEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingEntriesTimeTrackingEntryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimeTrackingEntriesTimeTrackingEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.time_tracking_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingEntriesTimeTrackingEntryGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTimeTrackingEntriesTimeTrackingEntryGidKey() {
  return [
    'time_tracking_entries',
    '/time_tracking_entries/{time_tracking_entry_gid}',
    'PUT',
  ] as const
}

export function usePutTimeTrackingEntriesTimeTrackingEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTimeTrackingEntriesTimeTrackingEntryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_entries>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .time_tracking_entries(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTimeTrackingEntriesTimeTrackingEntryGidKey() {
  return [
    'time_tracking_entries',
    '/time_tracking_entries/{time_tracking_entry_gid}',
    'DELETE',
  ] as const
}

export function useDeleteTimeTrackingEntriesTimeTrackingEntryGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_tracking_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTimeTrackingEntriesTimeTrackingEntryGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.time_tracking_entries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.time_tracking_entries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .time_tracking_entries(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimeTrackingEntriesKey(
  options?: Parameters<typeof client.time_tracking_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_tracking_entries', '/time_tracking_entries', keyArgs] as const
}

export function useGetTimeTrackingEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_entries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.time_tracking_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.time_tracking_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimeTrackingEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.time_tracking_entries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.time_tracking_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.time_tracking_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimeTrackingEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.time_tracking_entries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.time_tracking_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTimesheetApprovalStatusesTimesheetApprovalStatusGidKey(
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

export function useGetTimesheetApprovalStatusesTimesheetApprovalStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetApprovalStatusesTimesheetApprovalStatusGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.timesheet_approval_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimesheetApprovalStatusesTimesheetApprovalStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetApprovalStatusesTimesheetApprovalStatusGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.timesheet_approval_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTimesheetApprovalStatusesTimesheetApprovalStatusGidKey() {
  return [
    'timesheet_approval_statuses',
    '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
    'PUT',
  ] as const
}

export function usePutTimesheetApprovalStatusesTimesheetApprovalStatusGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timesheet_approval_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTimesheetApprovalStatusesTimesheetApprovalStatusGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.timesheet_approval_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.timesheet_approval_statuses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .timesheet_approval_statuses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimesheetApprovalStatusesKey(
  options: Parameters<typeof client.timesheet_approval_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timesheet_approval_statuses', '/timesheet_approval_statuses', keyArgs] as const
}

export function useGetTimesheetApprovalStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.timesheet_approval_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetApprovalStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.timesheet_approval_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimesheetApprovalStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.timesheet_approval_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTimesheetApprovalStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.timesheet_approval_statuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.timesheet_approval_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTimesheetApprovalStatusesKey() {
  return ['timesheet_approval_statuses', '/timesheet_approval_statuses', 'POST'] as const
}

export function usePostTimesheetApprovalStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.timesheet_approval_statuses.post>[0]
      options?: Parameters<typeof client.timesheet_approval_statuses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTimesheetApprovalStatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.timesheet_approval_statuses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.timesheet_approval_statuses.post>[0]
        options?: Parameters<typeof client.timesheet_approval_statuses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.timesheet_approval_statuses.post>[0]
            options?: Parameters<typeof client.timesheet_approval_statuses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.timesheet_approval_statuses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidTypeaheadKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/typeahead', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidTypeahead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTypeaheadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).typeahead.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidTypeahead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['typeahead']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidTypeaheadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['typeahead']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).typeahead.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserTaskListsUserTaskListGidKey(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_task_lists', '/user_task_lists/{user_task_list_gid}', params, keyArgs] as const
}

export function useGetUserTaskListsUserTaskListGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserTaskListsUserTaskListGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_task_lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserTaskListsUserTaskListGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_task_lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_task_lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserTaskListsUserTaskListGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_task_lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_task_lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserGidUserTaskListKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/user_task_list', params, keyArgs] as const
}

export function useGetUsersUserGidUserTaskList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidUserTaskListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).user_task_list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGidUserTaskList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['user_task_list']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidUserTaskListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['user_task_list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).user_task_list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserGidKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}', params, keyArgs] as const
}

export function useGetUsersUserGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserGidKey() {
  return ['users', '/users/{user_gid}', 'PUT'] as const
}

export function usePutUsersUserGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserGidFavoritesKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/favorites', params, keyArgs] as const
}

export function useGetUsersUserGidFavorites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidFavoritesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).favorites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGidFavorites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['favorites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidFavoritesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['favorites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).favorites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamsTeamGidUsersKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_gid}/users', params, keyArgs] as const
}

export function useGetTeamsTeamGidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsTeamGidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsTeamGidUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidUsersKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}/users', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidUsersUserGidKey(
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

export function useGetWorkspacesWorkspaceGidUsersUserGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidUsersUserGidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidUsersUserGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidUsersUserGidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWorkspacesWorkspaceGidUsersUserGidKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/users/{user_gid}', 'PUT'] as const
}

export function usePutWorkspacesWorkspaceGidUsersUserGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWorkspacesWorkspaceGidUsersUserGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.workspaces>['users']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['users']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .users(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksKey(options: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function useGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.post>[0]
        options?: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksWebhookGidKey(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{webhook_gid}', params, keyArgs] as const
}

export function useGetWebhooksWebhookGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksWebhookGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhooksWebhookGidKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'PUT'] as const
}

export function usePutWebhooksWebhookGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksWebhookGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksWebhookGidKey() {
  return ['webhooks', '/webhooks/{webhook_gid}', 'DELETE'] as const
}

export function useDeleteWebhooksWebhookGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksWebhookGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspaceMembershipsWorkspaceMembershipGidKey(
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

export function useGetWorkspaceMembershipsWorkspaceMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspaceMembershipsWorkspaceMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspace_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspaceMembershipsWorkspaceMembershipGid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspace_memberships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspace_memberships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspaceMembershipsWorkspaceMembershipGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspace_memberships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspace_memberships(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserGidWorkspaceMembershipsKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_gid}/workspace_memberships', params, keyArgs] as const
}

export function useGetUsersUserGidWorkspaceMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidWorkspaceMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).workspace_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserGidWorkspaceMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['workspace_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserGidWorkspaceMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).workspace_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidWorkspaceMembershipsKey(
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

export function useGetWorkspacesWorkspaceGidWorkspaceMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidWorkspaceMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .workspace_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidWorkspaceMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidWorkspaceMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['workspace_memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .workspace_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesKey(options?: Parameters<typeof client.workspaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces', keyArgs] as const
}

export function useGetWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_gid}', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWorkspacesWorkspaceGidKey() {
  return ['workspaces', '/workspaces/{workspace_gid}', 'PUT'] as const
}

export function usePutWorkspacesWorkspaceGid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWorkspacesWorkspaceGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceGidAddUserKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/addUser', 'POST'] as const
}

export function usePostWorkspacesWorkspaceGidAddUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceGidAddUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['addUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['addUser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).addUser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceGidRemoveUserKey() {
  return ['workspaces', '/workspaces/{workspace_gid}/removeUser', 'POST'] as const
}

export function usePostWorkspacesWorkspaceGidRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceGidRemoveUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['removeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['removeUser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .removeUser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceGidEventsKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspace_gid}/events', params] as const
}

export function useGetWorkspacesWorkspaceGidEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceGidEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceGidEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
