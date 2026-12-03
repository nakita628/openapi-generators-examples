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

export function getAdminsKey() {
  return ['admins'] as const
}

export function getAiKey() {
  return ['ai'] as const
}

export function getArticlesKey() {
  return ['articles'] as const
}

export function getAudiencesKey() {
  return ['audiences'] as const
}

export function getAwayStatusReasonsKey() {
  return ['away_status_reasons'] as const
}

export function getBrandsKey() {
  return ['brands'] as const
}

export function getCallsKey() {
  return ['calls'] as const
}

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getContentKey() {
  return ['content'] as const
}

export function getContentSnippetsKey() {
  return ['content_snippets'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getCustomObjectInstancesKey() {
  return ['custom_object_instances'] as const
}

export function getDataAttributesKey() {
  return ['data_attributes'] as const
}

export function getDataConnectorsKey() {
  return ['data_connectors'] as const
}

export function getDownloadKey() {
  return ['download'] as const
}

export function getDynamicContentsKey() {
  return ['dynamic_contents'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getFinKey() {
  return ['fin'] as const
}

export function getFinVoiceKey() {
  return ['fin_voice'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getHelpCenterKey() {
  return ['help_center'] as const
}

export function getInternalArticlesKey() {
  return ['internal_articles'] as const
}

export function getIpAllowlistKey() {
  return ['ip_allowlist'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getMacrosKey() {
  return ['macros'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getNewsKey() {
  return ['news'] as const
}

export function getNotesKey() {
  return ['notes'] as const
}

export function getOfficeHoursSchedulesKey() {
  return ['office_hours_schedules'] as const
}

export function getPhoneCallRedirectsKey() {
  return ['phone_call_redirects'] as const
}

export function getSegmentsKey() {
  return ['segments'] as const
}

export function getSubscriptionTypesKey() {
  return ['subscription_types'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTicketStatesKey() {
  return ['ticket_states'] as const
}

export function getTicketTypesKey() {
  return ['ticket_types'] as const
}

export function getTicketsKey() {
  return ['tickets'] as const
}

export function getVisitorsKey() {
  return ['visitors'] as const
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMacrosIdQueryKey(params: Parameters<typeof client.macros>[0]) {
  return ['macros', '/macros/{id}', params] as const
}

export function getMacrosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.macros>[0],
  options?: Parameters<ReturnType<typeof client.macros>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacrosIdQueryKey>
  >({
    queryKey: getMacrosIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .macros(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMacrosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.macros>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMacrosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.macros>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMacrosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacrosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.macros>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMacrosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.macros>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMacrosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMacrosQueryKey(options?: Parameters<typeof client.macros.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macros', '/macros', keyArgs] as const
}

export function getMacrosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macros.get>>['error'], null>,
>(options?: Parameters<typeof client.macros.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacrosQueryKey>
  >({
    queryKey: getMacrosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.macros.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMacros<
  TData = Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMacrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacros<
  TData = Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMacrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAdminsAdminIdAwayMutationKey() {
  return ['admins', '/admins/{admin_id}/away', 'PUT'] as const
}

export function getPutAdminsAdminIdAwayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['away']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admins>['away']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admins>['away']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admins>['away']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminsAdminIdAwayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins(params).away.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminsAdminIdAway<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['away']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admins>['away']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admins>['away']['put']>[0]
          options?: Parameters<ReturnType<typeof client.admins>['away']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminsAdminIdAwayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminsActivityLogsQueryKey(
  options?: Parameters<typeof client.admins.activity_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admins', '/admins/activity_logs', keyArgs] as const
}

export function getAdminsActivityLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.activity_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.admins.activity_logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admins.activity_logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminsActivityLogsQueryKey>
  >({
    queryKey: getAdminsActivityLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admins.activity_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminsActivityLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsActivityLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminsActivityLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminsActivityLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsActivityLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminsActivityLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminsActivityLogsSearchMutationKey() {
  return ['admins', '/admins/activity_logs/search', 'POST'] as const
}

export function getPostAdminsActivityLogsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_logs.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admins.activity_logs.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.admins.activity_logs.search.post>[0]
      options?: Parameters<typeof client.admins.activity_logs.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminsActivityLogsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins.activity_logs.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminsActivityLogsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_logs.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admins.activity_logs.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admins.activity_logs.search.post>[0]
          options?: Parameters<typeof client.admins.activity_logs.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminsActivityLogsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminsActivityLogEventTypesQueryKey() {
  return ['admins', '/admins/activity_log_event_types'] as const
}

export function getAdminsActivityLogEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.admins.activity_log_event_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminsActivityLogEventTypesQueryKey>
  >({
    queryKey: getAdminsActivityLogEventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admins.activity_log_event_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminsActivityLogEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsActivityLogEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_log_event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminsActivityLogEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminsActivityLogEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsActivityLogEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_log_event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminsActivityLogEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminsQueryKey(options?: Parameters<typeof client.admins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admins', '/admins', keyArgs] as const
}

export function getAdminsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(options?: Parameters<typeof client.admins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminsQueryKey>
  >({
    queryKey: getAdminsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
) {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    params,
    params2,
  ] as const
}

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey>
  >({
    queryKey: getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .office_hours_schedules(params)
        .office_hours_exceptions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationKey() {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    'PUT',
  ] as const
}

export function getPutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .office_hours_schedules(params)
        .office_hours_exceptions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
            >['put']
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
    getPutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationOptions<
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

export function getDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationKey() {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    'DELETE',
  ] as const
}

export function getDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .office_hours_schedules(params)
        .office_hours_exceptions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  params2: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
            >['delete']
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
    getDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationOptions<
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

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey(
  params: Parameters<typeof client.office_hours_schedules>[0],
) {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
    params,
  ] as const
}

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey>
  >({
    queryKey: getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .office_hours_schedules(params)
        .office_hours_exceptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsMutationKey() {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
    'POST',
  ] as const
}

export function getPostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.office_hours_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .office_hours_schedules(params)
        .office_hours_exceptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['post']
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
    getPostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsMutationOptions<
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

export function getOfficeHoursSchedulesIdQueryKey(
  params: Parameters<typeof client.office_hours_schedules>[0],
) {
  return ['office_hours_schedules', '/office_hours_schedules/{id}', params] as const
}

export function getOfficeHoursSchedulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: Parameters<ReturnType<typeof client.office_hours_schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficeHoursSchedulesIdQueryKey>
  >({
    queryKey: getOfficeHoursSchedulesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .office_hours_schedules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfficeHoursSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfficeHoursSchedulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.office_hours_schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfficeHoursSchedulesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfficeHoursSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfficeHoursSchedulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.office_hours_schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfficeHoursSchedulesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOfficeHoursSchedulesIdMutationKey() {
  return ['office_hours_schedules', '/office_hours_schedules/{id}', 'PUT'] as const
}

export function getPutOfficeHoursSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.office_hours_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.office_hours_schedules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.office_hours_schedules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOfficeHoursSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.office_hours_schedules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOfficeHoursSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.office_hours_schedules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.office_hours_schedules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOfficeHoursSchedulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOfficeHoursSchedulesIdMutationKey() {
  return ['office_hours_schedules', '/office_hours_schedules/{id}', 'DELETE'] as const
}

export function getDeleteOfficeHoursSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.office_hours_schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.office_hours_schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.office_hours_schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOfficeHoursSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.office_hours_schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfficeHoursSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.office_hours_schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.office_hours_schedules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.office_hours_schedules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOfficeHoursSchedulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getOfficeHoursSchedulesQueryKey() {
  return ['office_hours_schedules', '/office_hours_schedules'] as const
}

export function getOfficeHoursSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.office_hours_schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.office_hours_schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfficeHoursSchedulesQueryKey>
  >({
    queryKey: getOfficeHoursSchedulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.office_hours_schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfficeHoursSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfficeHoursSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.office_hours_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfficeHoursSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfficeHoursSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfficeHoursSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.office_hours_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfficeHoursSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOfficeHoursSchedulesMutationKey() {
  return ['office_hours_schedules', '/office_hours_schedules', 'POST'] as const
}

export function getPostOfficeHoursSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.office_hours_schedules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.office_hours_schedules.post>[0]
      options?: Parameters<typeof client.office_hours_schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfficeHoursSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.office_hours_schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfficeHoursSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.office_hours_schedules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.office_hours_schedules.post>[0]
          options?: Parameters<typeof client.office_hours_schedules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfficeHoursSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminsAdminIdQueryKey(params: Parameters<typeof client.admins>[0]) {
  return ['admins', '/admins/{admin_id}', params] as const
}

export function getAdminsAdminIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admins>[0],
  options?: Parameters<ReturnType<typeof client.admins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminsAdminIdQueryKey>
  >({
    queryKey: getAdminsAdminIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .admins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminsAdminId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsAdminIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminsAdminIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminsAdminId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminsAdminIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminsAdminIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAdminsRemoveMutationKey() {
  return ['admins', '/admins/remove', 'DELETE'] as const
}

export function getDeleteAdminsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admins.remove.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admins.remove.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admins.remove.delete>[0]
      options: Parameters<typeof client.admins.remove.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins.remove.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.admins.remove.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admins.remove.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.admins.remove.delete>[0]
          options: Parameters<typeof client.admins.remove.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAiContentImportSourcesQueryKey(
  options?: Parameters<typeof client.ai.content_import_sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/content_import_sources', keyArgs] as const
}

export function getAiContentImportSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.content_import_sources.get>>['error'], null>,
>(options?: Parameters<typeof client.ai.content_import_sources.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiContentImportSourcesQueryKey>
  >({
    queryKey: getAiContentImportSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.content_import_sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAiContentImportSources<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.content_import_sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiContentImportSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.content_import_sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAiContentImportSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiContentImportSources<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.content_import_sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiContentImportSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.content_import_sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAiContentImportSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAiContentImportSourcesMutationKey() {
  return ['ai', '/ai/content_import_sources', 'POST'] as const
}

export function getPostAiContentImportSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ai.content_import_sources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ai.content_import_sources.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ai.content_import_sources.post>[0]
      options?: Parameters<typeof client.ai.content_import_sources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiContentImportSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.content_import_sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAiContentImportSources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ai.content_import_sources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ai.content_import_sources.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ai.content_import_sources.post>[0]
          options?: Parameters<typeof client.ai.content_import_sources.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiContentImportSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAiContentImportSourcesSourceIdQueryKey(
  params: Parameters<typeof client.ai.content_import_sources>[0],
) {
  return ['ai', '/ai/content_import_sources/{source_id}', params] as const
}

export function getAiContentImportSourcesSourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.content_import_sources>[0],
  options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiContentImportSourcesSourceIdQueryKey>
  >({
    queryKey: getAiContentImportSourcesSourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai
        .content_import_sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAiContentImportSourcesSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.content_import_sources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiContentImportSourcesSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAiContentImportSourcesSourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAiContentImportSourcesSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.content_import_sources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiContentImportSourcesSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAiContentImportSourcesSourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAiContentImportSourcesSourceIdMutationKey() {
  return ['ai', '/ai/content_import_sources/{source_id}', 'PUT'] as const
}

export function getPutAiContentImportSourcesSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.content_import_sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ai.content_import_sources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAiContentImportSourcesSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.content_import_sources(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAiContentImportSourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.content_import_sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ai.content_import_sources>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAiContentImportSourcesSourceIdMutationOptions<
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

export function getDeleteAiContentImportSourcesSourceIdMutationKey() {
  return ['ai', '/ai/content_import_sources/{source_id}', 'DELETE'] as const
}

export function getDeleteAiContentImportSourcesSourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.content_import_sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ai.content_import_sources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiContentImportSourcesSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.content_import_sources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAiContentImportSourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.content_import_sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ai.content_import_sources>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAiContentImportSourcesSourceIdMutationOptions<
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

export function getAiExternalPagesQueryKey(
  options?: Parameters<typeof client.ai.external_pages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ai', '/ai/external_pages', keyArgs] as const
}

export function getAiExternalPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.external_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.get>>['error'], null>,
>(options?: Parameters<typeof client.ai.external_pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ai.external_pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAiExternalPagesQueryKey>
  >({
    queryKey: getAiExternalPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai.external_pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAiExternalPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.external_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai.external_pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiExternalPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.external_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAiExternalPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAiExternalPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.external_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ai.external_pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAiExternalPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.external_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAiExternalPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAiExternalPagesMutationKey() {
  return ['ai', '/ai/external_pages', 'POST'] as const
}

export function getPostAiExternalPagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ai.external_pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ai.external_pages.post>[0]
      options?: Parameters<typeof client.ai.external_pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiExternalPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.external_pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAiExternalPages<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ai.external_pages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ai.external_pages.post>[0]
          options?: Parameters<typeof client.ai.external_pages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiExternalPagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAiExternalPagesPageIdQueryKey(
  params: Parameters<typeof client.ai.external_pages>[0],
) {
  return ['ai', '/ai/external_pages/{page_id}', params] as const
}

export function getAiExternalPagesPageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  options?: Parameters<ReturnType<typeof client.ai.external_pages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAiExternalPagesPageIdQueryKey>
  >({
    queryKey: getAiExternalPagesPageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ai
        .external_pages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAiExternalPagesPageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiExternalPagesPageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.external_pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAiExternalPagesPageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAiExternalPagesPageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAiExternalPagesPageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.external_pages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAiExternalPagesPageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAiExternalPagesPageIdMutationKey() {
  return ['ai', '/ai/external_pages/{page_id}', 'PUT'] as const
}

export function getPutAiExternalPagesPageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.external_pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ai.external_pages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ai.external_pages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAiExternalPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.external_pages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAiExternalPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ai.external_pages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ai.external_pages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAiExternalPagesPageIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAiExternalPagesPageIdMutationKey() {
  return ['ai', '/ai/external_pages/{page_id}', 'DELETE'] as const
}

export function getDeleteAiExternalPagesPageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.external_pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ai.external_pages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ai.external_pages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiExternalPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.external_pages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAiExternalPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ai.external_pages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ai.external_pages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAiExternalPagesPageIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAiExternalPagesExternalPageIdTagsMutationKey() {
  return ['ai', '/ai/external_pages/{external_page_id}/tags', 'POST'] as const
}

export function getPostAiExternalPagesExternalPageIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ai.external_pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ai.external_pages>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ai.external_pages>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAiExternalPagesExternalPageIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai.external_pages(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAiExternalPagesExternalPageIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ai.external_pages>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ai.external_pages>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAiExternalPagesExternalPageIdTagsMutationOptions<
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

export function getDeleteAiExternalPagesExternalPageIdTagsIdMutationKey() {
  return ['ai', '/ai/external_pages/{external_page_id}/tags/{id}', 'DELETE'] as const
}

export function getDeleteAiExternalPagesExternalPageIdTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  params2: Parameters<ReturnType<typeof client.ai.external_pages>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAiExternalPagesExternalPageIdTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ai
        .external_pages(params)
        .tags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAiExternalPagesExternalPageIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ai.external_pages>[0],
  params2: Parameters<ReturnType<typeof client.ai.external_pages>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']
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
  const mutationDefaults = getDeleteAiExternalPagesExternalPageIdTagsIdMutationOptions<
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

export function getArticlesQueryKey(options?: Parameters<typeof client.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles', keyArgs] as const
}

export function getArticlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(options?: Parameters<typeof client.articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesQueryKey>
  >({
    queryKey: getArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostArticlesMutationKey() {
  return ['articles', '/articles', 'POST'] as const
}

export function getPostArticlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.articles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.articles.post>[0]
      options?: Parameters<typeof client.articles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.articles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.articles.post>[0]
          options?: Parameters<typeof client.articles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostArticlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getArticlesArticleIdQueryKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{article_id}', params] as const
}

export function getArticlesArticleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdQueryKey>
  >({
    queryKey: getArticlesArticleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesArticleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesArticleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutArticlesArticleIdMutationKey() {
  return ['articles', '/articles/{article_id}', 'PUT'] as const
}

export function getPutArticlesArticleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.articles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.articles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutArticlesArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutArticlesArticleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.articles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.articles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutArticlesArticleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteArticlesArticleIdMutationKey() {
  return ['articles', '/articles/{article_id}', 'DELETE'] as const
}

export function getDeleteArticlesArticleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.articles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.articles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteArticlesArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.articles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.articles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteArticlesArticleIdMutationOptions<TError, TOnMutateResult>(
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

export function getArticlesIdDraftQueryKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{id}/draft', params] as const
}

export function getArticlesIdDraftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['draft']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesIdDraftQueryKey>
  >({
    queryKey: getArticlesIdDraftQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesIdDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['draft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesIdDraftQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticlesIdDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['draft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesIdDraftQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutArticlesIdDraftMutationKey() {
  return ['articles', '/articles/{id}/draft', 'PUT'] as const
}

export function getPutArticlesIdDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.articles>['draft']['put']>[0]
      options?: Parameters<ReturnType<typeof client.articles>['draft']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutArticlesIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles(params).draft.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutArticlesIdDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.articles>['draft']['put']>[0]
          options?: Parameters<ReturnType<typeof client.articles>['draft']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutArticlesIdDraftMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostArticlesIdDraftPublishMutationKey() {
  return ['articles', '/articles/{id}/draft/publish', 'POST'] as const
}

export function getPostArticlesIdDraftPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.articles>['draft']['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.articles>['draft']['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArticlesIdDraftPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles(params).draft.publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArticlesIdDraftPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.articles>['draft']['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.articles>['draft']['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostArticlesIdDraftPublishMutationOptions<TError, TOnMutateResult>(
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

export function getPostArticlesArticleIdTagsMutationKey() {
  return ['articles', '/articles/{article_id}/tags', 'POST'] as const
}

export function getPostArticlesArticleIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.articles>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.articles>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArticlesArticleIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArticlesArticleIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.articles>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.articles>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostArticlesArticleIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteArticlesArticleIdTagsIdMutationKey() {
  return ['articles', '/articles/{article_id}/tags/{id}', 'DELETE'] as const
}

export function getDeleteArticlesArticleIdTagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteArticlesArticleIdTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.articles(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteArticlesArticleIdTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteArticlesArticleIdTagsIdMutationOptions<TError, TOnMutateResult>(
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

export function getArticlesArticleIdVersionsQueryKey(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles/{article_id}/versions', params, keyArgs] as const
}

export function getArticlesArticleIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
  >({
    queryKey: getArticlesArticleIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsIdQueryKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles/{article_id}/versions/{id}', params, params2, keyArgs] as const
}

export function getArticlesArticleIdVersionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesArticleIdVersionsIdQueryKey>
  >({
    queryKey: getArticlesArticleIdVersionsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .articles(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesArticleIdVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticlesArticleIdVersionsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticlesArticleIdVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesArticleIdVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticlesArticleIdVersionsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getArticlesSearchQueryKey(
  options?: Parameters<typeof client.articles.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles/search', keyArgs] as const
}

export function getArticlesSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.get>>['error'], null>,
>(options?: Parameters<typeof client.articles.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesSearchQueryKey>
  >({
    queryKey: getArticlesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.articles.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticlesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAwayStatusReasonsQueryKey() {
  return ['away_status_reasons', '/away_status_reasons'] as const
}

export function getAwayStatusReasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.away_status_reasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.away_status_reasons.get>>['error'], null>,
>(options?: Parameters<typeof client.away_status_reasons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.away_status_reasons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAwayStatusReasonsQueryKey>
  >({
    queryKey: getAwayStatusReasonsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.away_status_reasons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAwayStatusReasons<
  TData = Extract<
    Awaited<ReturnType<typeof client.away_status_reasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.away_status_reasons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.away_status_reasons.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAwayStatusReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.away_status_reasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAwayStatusReasonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAwayStatusReasons<
  TData = Extract<
    Awaited<ReturnType<typeof client.away_status_reasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.away_status_reasons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.away_status_reasons.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAwayStatusReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.away_status_reasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAwayStatusReasonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAudiencesQueryKey(options?: Parameters<typeof client.audiences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audiences', '/audiences', keyArgs] as const
}

export function getAudiencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(options?: Parameters<typeof client.audiences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAudiencesQueryKey>
  >({
    queryKey: getAudiencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAudiencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAudiencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAudiencesMutationKey() {
  return ['audiences', '/audiences', 'POST'] as const
}

export function getPostAudiencesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audiences.post>[0]
      options?: Parameters<typeof client.audiences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAudiencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audiences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.audiences.post>[0]
          options?: Parameters<typeof client.audiences.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAudiencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAudiencesIdQueryKey(params: Parameters<typeof client.audiences>[0]) {
  return ['audiences', '/audiences/{id}', params] as const
}

export function getAudiencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: Parameters<ReturnType<typeof client.audiences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAudiencesIdQueryKey>
  >({
    queryKey: getAudiencesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .audiences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAudiencesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAudiencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAudiencesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAudiencesIdMutationKey() {
  return ['audiences', '/audiences/{id}', 'PUT'] as const
}

export function getPutAudiencesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audiences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.audiences>['put']>[0]
      options?: Parameters<ReturnType<typeof client.audiences>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAudiencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audiences(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAudiencesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.audiences>['put']>[0]
          options?: Parameters<ReturnType<typeof client.audiences>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAudiencesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAudiencesIdMutationKey() {
  return ['audiences', '/audiences/{id}', 'DELETE'] as const
}

export function getDeleteAudiencesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audiences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audiences>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.audiences>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAudiencesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audiences(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAudiencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audiences>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.audiences>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.audiences>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAudiencesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportReportingDataEnqueueMutationKey() {
  return ['export', '/export/reporting_data/enqueue', 'POST'] as const
}

export function getPostExportReportingDataEnqueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.enqueue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.export.reporting_data.enqueue.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.export.reporting_data.enqueue.post>[0]
      options?: Parameters<typeof client.export.reporting_data.enqueue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportReportingDataEnqueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export.reporting_data.enqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportReportingDataEnqueue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.enqueue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.export.reporting_data.enqueue.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.export.reporting_data.enqueue.post>[0]
          options?: Parameters<typeof client.export.reporting_data.enqueue.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportReportingDataEnqueueMutationOptions<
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

export function getExportReportingDataJobIdentifierQueryKey(
  params: Parameters<typeof client.export.reporting_data>[0],
) {
  return ['export', '/export/reporting_data/{job_identifier}', params] as const
}

export function getExportReportingDataJobIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.reporting_data>[0],
  options?: Parameters<ReturnType<typeof client.export.reporting_data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportReportingDataJobIdentifierQueryKey>
  >({
    queryKey: getExportReportingDataJobIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export
        .reporting_data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportReportingDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.reporting_data>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportReportingDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.reporting_data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportReportingDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportReportingDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.reporting_data>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportReportingDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.reporting_data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportReportingDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportReportingDataGetDatasetsQueryKey() {
  return ['export', '/export/reporting_data/get_datasets'] as const
}

export function getExportReportingDataGetDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.export.reporting_data.get_datasets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportReportingDataGetDatasetsQueryKey>
  >({
    queryKey: getExportReportingDataGetDatasetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.reporting_data.get_datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportReportingDataGetDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportReportingDataGetDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.reporting_data.get_datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportReportingDataGetDatasetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportReportingDataGetDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportReportingDataGetDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.reporting_data.get_datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportReportingDataGetDatasetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDownloadReportingDataJobIdentifierQueryKey(
  params: Parameters<typeof client.download.reporting_data>[0],
) {
  return ['download', '/download/reporting_data/{job_identifier}', params] as const
}

export function getDownloadReportingDataJobIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.reporting_data>[0],
  options: Parameters<ReturnType<typeof client.download.reporting_data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDownloadReportingDataJobIdentifierQueryKey>
  >({
    queryKey: getDownloadReportingDataJobIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.download
        .reporting_data(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDownloadReportingDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.reporting_data>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDownloadReportingDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.download.reporting_data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDownloadReportingDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDownloadReportingDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.reporting_data>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDownloadReportingDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.download.reporting_data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDownloadReportingDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFinStartMutationKey() {
  return ['fin', '/fin/start', 'POST'] as const
}

export function getPostFinStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin.start.post>[0]
      options?: Parameters<typeof client.fin.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinStart<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fin.start.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fin.start.post>[0]
          options?: Parameters<typeof client.fin.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFinReplyMutationKey() {
  return ['fin', '/fin/reply', 'POST'] as const
}

export function getPostFinReplyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.reply.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin.reply.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin.reply.post>[0]
      options?: Parameters<typeof client.fin.reply.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinReply<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.reply.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fin.reply.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fin.reply.post>[0]
          options?: Parameters<typeof client.fin.reply.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinReplyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFinCsatMutationKey() {
  return ['fin', '/fin/csat', 'POST'] as const
}

export function getPostFinCsatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.csat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin.csat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin.csat.post>[0]
      options?: Parameters<typeof client.fin.csat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinCsatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.csat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinCsat<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.csat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fin.csat.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fin.csat.post>[0]
          options?: Parameters<typeof client.fin.csat.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinCsatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFinCapabilitiesMutationKey() {
  return ['fin', '/fin/capabilities', 'POST'] as const
}

export function getPostFinCapabilitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.capabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin.capabilities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin.capabilities.post>[0]
      options?: Parameters<typeof client.fin.capabilities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinCapabilitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.capabilities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.capabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fin.capabilities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fin.capabilities.post>[0]
          options?: Parameters<typeof client.fin.capabilities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinCapabilitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFinAskMutationKey() {
  return ['fin', '/fin/ask', 'POST'] as const
}

export function getPostFinAskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin.ask.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin.ask.post>[0]
      options?: Parameters<typeof client.fin.ask.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinAskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.ask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fin.ask.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fin.ask.post>[0]
          options?: Parameters<typeof client.fin.ask.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinAskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFinProceduresProcedureIdRunMutationKey() {
  return ['fin', '/fin/procedures/{procedure_id}/run', 'POST'] as const
}

export function getPostFinProceduresProcedureIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin.procedures>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fin.procedures>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fin.procedures>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fin.procedures>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.fin.procedures>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinProceduresProcedureIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.procedures(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinProceduresProcedureIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin.procedures>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fin.procedures>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin.procedures>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.fin.procedures>['run']['post']>[0]
          options?: Parameters<ReturnType<typeof client.fin.procedures>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinProceduresProcedureIdRunMutationOptions<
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

export function getPostFinEscalateMutationKey() {
  return ['fin', '/fin/escalate', 'POST'] as const
}

export function getPostFinEscalateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.escalate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin.escalate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin.escalate.post>[0]
      options?: Parameters<typeof client.fin.escalate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinEscalateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin.escalate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinEscalate<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.escalate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fin.escalate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fin.escalate.post>[0]
          options?: Parameters<typeof client.fin.escalate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinEscalateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'help_center',
    '/help_center/help_centers/{help_center_id}/redirects',
    params,
    keyArgs,
  ] as const
}

export function getHelpCenterHelpCentersHelpCenterIdRedirectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey>
  >({
    queryKey: getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help_center
        .help_centers(params)
        .redirects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCenterHelpCentersHelpCenterIdRedirects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHelpCenterHelpCentersHelpCenterIdRedirectsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHelpCenterHelpCentersHelpCenterIdRedirects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHelpCenterHelpCentersHelpCenterIdRedirectsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostHelpCenterHelpCentersHelpCenterIdRedirectsMutationKey() {
  return ['help_center', '/help_center/help_centers/{help_center_id}/redirects', 'POST'] as const
}

export function getPostHelpCenterHelpCentersHelpCenterIdRedirectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.help_center.help_centers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.help_center.help_centers>['redirects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHelpCenterHelpCentersHelpCenterIdRedirectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.help_center
        .help_centers(params)
        .redirects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHelpCenterHelpCentersHelpCenterIdRedirects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.help_center.help_centers>['redirects']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.help_center.help_centers>['redirects']['post']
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
  const mutationDefaults = getPostHelpCenterHelpCentersHelpCenterIdRedirectsMutationOptions<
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

export function getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey(
  params: Parameters<typeof client.help_center.help_centers>[0],
  params2: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
) {
  return [
    'help_center',
    '/help_center/help_centers/{help_center_id}/redirects/{id}',
    params,
    params2,
  ] as const
}

export function getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  params2: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey>
  >({
    queryKey: getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help_center
        .help_centers(params)
        .redirects(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCenterHelpCentersHelpCenterIdRedirectsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  params2: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHelpCenterHelpCentersHelpCenterIdRedirectsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  params2: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteHelpCenterHelpCentersHelpCenterIdRedirectsIdMutationKey() {
  return [
    'help_center',
    '/help_center/help_centers/{help_center_id}/redirects/{id}',
    'DELETE',
  ] as const
}

export function getDeleteHelpCenterHelpCentersHelpCenterIdRedirectsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  params2: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHelpCenterHelpCentersHelpCenterIdRedirectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.help_center
        .help_centers(params)
        .redirects(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHelpCenterHelpCentersHelpCenterIdRedirectsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  params2: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['delete']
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
  const mutationDefaults = getDeleteHelpCenterHelpCentersHelpCenterIdRedirectsIdMutationOptions<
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

export function getHelpCenterCollectionsQueryKey(
  options?: Parameters<typeof client.help_center.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['help_center', '/help_center/collections', keyArgs] as const
}

export function getHelpCenterCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.help_center.collections.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.help_center.collections.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCenterCollectionsQueryKey>
  >({
    queryKey: getHelpCenterCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help_center.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCenterCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.help_center.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHelpCenterCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHelpCenterCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.help_center.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHelpCenterCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHelpCenterCollectionsMutationKey() {
  return ['help_center', '/help_center/collections', 'POST'] as const
}

export function getPostHelpCenterCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.help_center.collections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.help_center.collections.post>[0]
      options?: Parameters<typeof client.help_center.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHelpCenterCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.help_center.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHelpCenterCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.help_center.collections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.help_center.collections.post>[0]
          options?: Parameters<typeof client.help_center.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHelpCenterCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHelpCenterCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.help_center.collections>[0],
) {
  return ['help_center', '/help_center/collections/{collection_id}', params] as const
}

export function getHelpCenterCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.collections>[0],
  options?: Parameters<ReturnType<typeof client.help_center.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCenterCollectionsCollectionIdQueryKey>
  >({
    queryKey: getHelpCenterCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help_center
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCenterCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHelpCenterCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHelpCenterCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHelpCenterCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutHelpCenterCollectionsCollectionIdMutationKey() {
  return ['help_center', '/help_center/collections/{collection_id}', 'PUT'] as const
}

export function getPutHelpCenterCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.help_center.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.help_center.collections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.help_center.collections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHelpCenterCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.help_center.collections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHelpCenterCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.help_center.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.help_center.collections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.help_center.collections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutHelpCenterCollectionsCollectionIdMutationOptions<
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

export function getDeleteHelpCenterCollectionsCollectionIdMutationKey() {
  return ['help_center', '/help_center/collections/{collection_id}', 'DELETE'] as const
}

export function getDeleteHelpCenterCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.help_center.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.help_center.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.help_center.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHelpCenterCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.help_center.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHelpCenterCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.help_center.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.help_center.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.help_center.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHelpCenterCollectionsCollectionIdMutationOptions<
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

export function getHelpCenterHelpCentersHelpCenterIdQueryKey(
  params: Parameters<typeof client.help_center.help_centers>[0],
) {
  return ['help_center', '/help_center/help_centers/{help_center_id}', params] as const
}

export function getHelpCenterHelpCentersHelpCenterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: Parameters<ReturnType<typeof client.help_center.help_centers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdQueryKey>
  >({
    queryKey: getHelpCenterHelpCentersHelpCenterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help_center
        .help_centers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCenterHelpCentersHelpCenterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.help_centers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHelpCenterHelpCentersHelpCenterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHelpCenterHelpCentersHelpCenterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.help_center.help_centers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.help_centers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHelpCenterHelpCentersHelpCenterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHelpCenterHelpCentersQueryKey() {
  return ['help_center', '/help_center/help_centers'] as const
}

export function getHelpCenterHelpCentersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.help_centers.get>>['error'], null>,
>(options?: Parameters<typeof client.help_center.help_centers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCenterHelpCentersQueryKey>
  >({
    queryKey: getHelpCenterHelpCentersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help_center.help_centers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCenterHelpCenters<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.help_centers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.help_centers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHelpCenterHelpCentersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHelpCenterHelpCenters<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.help_centers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCenterHelpCentersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.help_centers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHelpCenterHelpCentersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInternalArticlesQueryKey(
  options?: Parameters<typeof client.internal_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal_articles', '/internal_articles', keyArgs] as const
}

export function getInternalArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.get>>['error'], null>,
>(options?: Parameters<typeof client.internal_articles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal_articles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalArticlesQueryKey>
  >({
    queryKey: getInternalArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal_articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternalArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.internal_articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInternalArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.internal_articles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInternalArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInternalArticlesMutationKey() {
  return ['internal_articles', '/internal_articles', 'POST'] as const
}

export function getPostInternalArticlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.internal_articles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.internal_articles.post>[0]
      options?: Parameters<typeof client.internal_articles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternalArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal_articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternalArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.internal_articles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.internal_articles.post>[0]
          options?: Parameters<typeof client.internal_articles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternalArticlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInternalArticlesInternalArticleIdQueryKey(
  params: Parameters<typeof client.internal_articles>[0],
) {
  return ['internal_articles', '/internal_articles/{internal_article_id}', params] as const
}

export function getInternalArticlesInternalArticleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal_articles>[0],
  options?: Parameters<ReturnType<typeof client.internal_articles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternalArticlesInternalArticleIdQueryKey>
  >({
    queryKey: getInternalArticlesInternalArticleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .internal_articles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInternalArticlesInternalArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal_articles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalArticlesInternalArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.internal_articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInternalArticlesInternalArticleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalArticlesInternalArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal_articles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalArticlesInternalArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.internal_articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInternalArticlesInternalArticleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutInternalArticlesInternalArticleIdMutationKey() {
  return ['internal_articles', '/internal_articles/{internal_article_id}', 'PUT'] as const
}

export function getPutInternalArticlesInternalArticleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.internal_articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.internal_articles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.internal_articles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.internal_articles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInternalArticlesInternalArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal_articles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInternalArticlesInternalArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal_articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.internal_articles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.internal_articles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.internal_articles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInternalArticlesInternalArticleIdMutationOptions<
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

export function getDeleteInternalArticlesInternalArticleIdMutationKey() {
  return ['internal_articles', '/internal_articles/{internal_article_id}', 'DELETE'] as const
}

export function getDeleteInternalArticlesInternalArticleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.internal_articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.internal_articles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.internal_articles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.internal_articles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInternalArticlesInternalArticleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal_articles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInternalArticlesInternalArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal_articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.internal_articles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.internal_articles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.internal_articles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInternalArticlesInternalArticleIdMutationOptions<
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

export function getPostInternalArticlesInternalArticleIdTagsMutationKey() {
  return ['internal_articles', '/internal_articles/{internal_article_id}/tags', 'POST'] as const
}

export function getPostInternalArticlesInternalArticleIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.internal_articles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.internal_articles>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.internal_articles>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.internal_articles>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternalArticlesInternalArticleIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal_articles(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternalArticlesInternalArticleIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal_articles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.internal_articles>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.internal_articles>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.internal_articles>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternalArticlesInternalArticleIdTagsMutationOptions<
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

export function getDeleteInternalArticlesInternalArticleIdTagsIdMutationKey() {
  return [
    'internal_articles',
    '/internal_articles/{internal_article_id}/tags/{id}',
    'DELETE',
  ] as const
}

export function getDeleteInternalArticlesInternalArticleIdTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal_articles>[0],
  params2: Parameters<ReturnType<typeof client.internal_articles>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInternalArticlesInternalArticleIdTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .internal_articles(params)
        .tags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInternalArticlesInternalArticleIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal_articles>[0],
  params2: Parameters<ReturnType<typeof client.internal_articles>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']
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
  const mutationDefaults = getDeleteInternalArticlesInternalArticleIdTagsIdMutationOptions<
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

export function getInternalArticlesSearchQueryKey(
  options?: Parameters<typeof client.internal_articles.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal_articles', '/internal_articles/search', keyArgs] as const
}

export function getInternalArticlesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.search.get>>['error'], null>,
>(options?: Parameters<typeof client.internal_articles.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.internal_articles.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternalArticlesSearchQueryKey>
  >({
    queryKey: getInternalArticlesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal_articles.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternalArticlesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal_articles.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalArticlesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalArticlesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalArticlesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal_articles.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalArticlesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalArticlesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoldersQueryKey(options?: Parameters<typeof client.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders', keyArgs] as const
}

export function getFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersQueryKey>
  >({
    queryKey: getFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFoldersMutationKey() {
  return ['folders', '/folders', 'POST'] as const
}

export function getPostFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folders.post>[0]
          options?: Parameters<typeof client.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoldersIdQueryKey(params: Parameters<typeof client.folders>[0]) {
  return ['folders', '/folders/{id}', params] as const
}

export function getFoldersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersIdQueryKey>
  >({
    queryKey: getFoldersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFoldersIdMutationKey() {
  return ['folders', '/folders/{id}', 'PUT'] as const
}

export function getPutFoldersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.folders>['put']>[0]
          options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFoldersIdMutationKey() {
  return ['folders', '/folders/{id}', 'DELETE'] as const
}

export function getDeleteFoldersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpAllowlistQueryKey() {
  return ['ip_allowlist', '/ip_allowlist'] as const
}

export function getIpAllowlistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.get>>['error'], null>,
>(options?: Parameters<typeof client.ip_allowlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpAllowlistQueryKey>
  >({
    queryKey: getIpAllowlistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip_allowlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpAllowlist<
  TData = Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpAllowlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_allowlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpAllowlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpAllowlist<
  TData = Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpAllowlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_allowlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpAllowlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpAllowlistMutationKey() {
  return ['ip_allowlist', '/ip_allowlist', 'PUT'] as const
}

export function getPutIpAllowlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ip_allowlist.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ip_allowlist.put>[0]
      options?: Parameters<typeof client.ip_allowlist.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpAllowlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ip_allowlist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpAllowlist<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ip_allowlist.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ip_allowlist.put>[0]
          options?: Parameters<typeof client.ip_allowlist.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpAllowlistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompaniesQueryKey(options?: Parameters<typeof client.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies', keyArgs] as const
}

export function getCompaniesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: Parameters<typeof client.companies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesQueryKey>
  >({
    queryKey: getCompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCompaniesMutationKey() {
  return ['companies', '/companies', 'POST'] as const
}

export function getPostCompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.companies.post>[0]
      options?: Parameters<typeof client.companies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.companies.post>[0]
          options?: Parameters<typeof client.companies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{company_id}', params, keyArgs] as const
}

export function getCompaniesCompanyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesCompanyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesCompanyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCompaniesCompanyIdMutationKey() {
  return ['companies', '/companies/{company_id}', 'PUT'] as const
}

export function getPutCompaniesCompanyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCompaniesCompanyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['put']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCompaniesCompanyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCompaniesCompanyIdMutationKey() {
  return ['companies', '/companies/{company_id}', 'DELETE'] as const
}

export function getDeleteCompaniesCompanyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesCompanyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCompaniesCompanyIdMutationOptions<TError, TOnMutateResult>(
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

export function getCompaniesCompanyIdContactsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{company_id}/contacts', params, keyArgs] as const
}

export function getCompaniesCompanyIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdContactsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSegmentsQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{company_id}/segments', params] as const
}

export function getCompaniesCompanyIdSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['segments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdSegmentsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdSegmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdNotesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{company_id}/notes', params, keyArgs] as const
}

export function getCompaniesCompanyIdNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdNotesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdNotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdNotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdNotesMutationKey() {
  return ['companies', '/companies/{company_id}/notes', 'POST'] as const
}

export function getPostCompaniesCompanyIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['notes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['notes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['notes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdNotesMutationOptions<TError, TOnMutateResult>(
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

export function getPostCompaniesSearchMutationKey() {
  return ['companies', '/companies/search', 'POST'] as const
}

export function getPostCompaniesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.companies.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.companies.search.post>[0]
      options?: Parameters<typeof client.companies.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.companies.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.companies.search.post>[0]
          options?: Parameters<typeof client.companies.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCompaniesListMutationKey() {
  return ['companies', '/companies/list', 'POST'] as const
}

export function getPostCompaniesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.companies.list.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.companies.list.post>[0]
      options?: Parameters<typeof client.companies.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesList<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.companies.list.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.companies.list.post>[0]
          options?: Parameters<typeof client.companies.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCompaniesScrollQueryKey(
  options?: Parameters<typeof client.companies.scroll.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/scroll', keyArgs] as const
}

export function getCompaniesScrollQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.scroll.get>>['error'], null>,
>(options?: Parameters<typeof client.companies.scroll.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesScrollQueryKey>
  >({
    queryKey: getCompaniesScrollQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.companies.scroll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesScroll<
  TData = Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.scroll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesScrollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.scroll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesScrollQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompaniesScroll<
  TData = Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.scroll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesScrollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.scroll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesScrollQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsContactIdCompaniesQueryKey(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/companies', params, keyArgs] as const
}

export function getContactsContactIdCompaniesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdCompaniesQueryKey>
  >({
    queryKey: getContactsContactIdCompaniesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .companies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsContactIdCompanies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIdCompaniesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdCompanies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdCompaniesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsContactIdCompaniesMutationKey() {
  return ['contacts', '/contacts/{contact_id}/companies', 'POST'] as const
}

export function getPostContactsContactIdCompaniesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['companies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['companies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdCompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdCompanies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['companies']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['companies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdCompaniesMutationOptions<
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

export function getDeleteContactsContactIdCompaniesCompanyIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}/companies/{company_id}', 'DELETE'] as const
}

export function getDeleteContactsContactIdCompaniesCompanyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['companies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsContactIdCompaniesCompanyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).companies(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsContactIdCompaniesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['companies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']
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
  const mutationDefaults = getDeleteContactsContactIdCompaniesCompanyIdMutationOptions<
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

export function getContactsContactIdNotesQueryKey(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/notes', params, keyArgs] as const
}

export function getContactsContactIdNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdNotesQueryKey>
  >({
    queryKey: getContactsContactIdNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsContactIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIdNotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdNotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsContactIdNotesMutationKey() {
  return ['contacts', '/contacts/{contact_id}/notes', 'POST'] as const
}

export function getPostContactsContactIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['notes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['notes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['notes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdNotesMutationOptions<TError, TOnMutateResult>(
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

export function getContactsContactIdSegmentsQueryKey(
  params: Parameters<typeof client.contacts>[0],
) {
  return ['contacts', '/contacts/{contact_id}/segments', params] as const
}

export function getContactsContactIdSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdSegmentsQueryKey>
  >({
    queryKey: getContactsContactIdSegmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsContactIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactsContactIdSubscriptionsQueryKey(
  params: Parameters<typeof client.contacts>[0],
) {
  return ['contacts', '/contacts/{contact_id}/subscriptions', params] as const
}

export function getContactsContactIdSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdSubscriptionsQueryKey>
  >({
    queryKey: getContactsContactIdSubscriptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsContactIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIdSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsContactIdSubscriptionsMutationKey() {
  return ['contacts', '/contacts/{contact_id}/subscriptions', 'POST'] as const
}

export function getPostContactsContactIdSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['subscriptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['subscriptions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdSubscriptionsMutationOptions<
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

export function getDeleteContactsContactIdSubscriptionsSubscriptionIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}/subscriptions/{subscription_id}', 'DELETE'] as const
}

export function getDeleteContactsContactIdSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['subscriptions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsContactIdSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .contacts(params)
        .subscriptions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsContactIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['subscriptions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']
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
  const mutationDefaults = getDeleteContactsContactIdSubscriptionsSubscriptionIdMutationOptions<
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

export function getContactsContactIdTagsQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{contact_id}/tags', params] as const
}

export function getContactsContactIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdTagsQueryKey>
  >({
    queryKey: getContactsContactIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsContactIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsContactIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsContactIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsContactIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsContactIdTagsMutationKey() {
  return ['contacts', '/contacts/{contact_id}/tags', 'POST'] as const
}

export function getPostContactsContactIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsContactIdTagsTagIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}/tags/{tag_id}', 'DELETE'] as const
}

export function getDeleteContactsContactIdTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsContactIdTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsContactIdTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactsContactIdTagsTagIdMutationOptions<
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

export function getContactsDeletedQueryKey(
  options?: Parameters<typeof client.contacts.deleted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/deleted', keyArgs] as const
}

export function getContactsDeletedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.deleted.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.deleted.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsDeletedQueryKey>
  >({
    queryKey: getContactsDeletedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.deleted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactsDeleted<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsDeletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsDeletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsDeleted<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsDeletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsDeletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsContactIdQueryKey(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}', params, keyArgs] as const
}

export function getContactsContactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsContactIdQueryKey>
  >({
    queryKey: getContactsContactIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsContactIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsContactIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContactsContactIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}', 'PUT'] as const
}

export function getPutContactsContactIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsContactId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactsContactIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContactsContactIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}', 'DELETE'] as const
}

export function getDeleteContactsContactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactsContactIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostContactsMergeMutationKey() {
  return ['contacts', '/contacts/merge', 'POST'] as const
}

export function getPostContactsMergeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.merge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.merge.post>[0]
      options?: Parameters<typeof client.contacts.merge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.merge.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.merge.post>[0]
          options?: Parameters<typeof client.contacts.merge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsMergeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactsMergePreviewMutationKey() {
  return ['contacts', '/contacts/merge/preview', 'POST'] as const
}

export function getPostContactsMergePreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.merge.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.contacts.merge.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.merge.preview.post>[0]
      options?: Parameters<typeof client.contacts.merge.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMergePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.merge.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsMergePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.merge.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contacts.merge.preview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.merge.preview.post>[0]
          options?: Parameters<typeof client.contacts.merge.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsMergePreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactsSearchMutationKey() {
  return ['contacts', '/contacts/search', 'POST'] as const
}

export function getPostContactsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.search.post>[0]
      options?: Parameters<typeof client.contacts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.search.post>[0]
          options?: Parameters<typeof client.contacts.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsActivitiesQueryKey(
  options?: Parameters<typeof client.contacts.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/activities', keyArgs] as const
}

export function getContactsActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsActivitiesQueryKey>
  >({
    queryKey: getContactsActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contacts.activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contacts.activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.post>[0]
          options?: Parameters<typeof client.contacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsFindByExternalIdExternalIdQueryKey(
  params: Parameters<typeof client.contacts.find_by_external_id>[0],
  options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/find_by_external_id/{external_id}', params, keyArgs] as const
}

export function getContactsFindByExternalIdExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.find_by_external_id>[0],
  options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsFindByExternalIdExternalIdQueryKey>
  >({
    queryKey: getContactsFindByExternalIdExternalIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .find_by_external_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsFindByExternalIdExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.find_by_external_id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFindByExternalIdExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsFindByExternalIdExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsFindByExternalIdExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.find_by_external_id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFindByExternalIdExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsFindByExternalIdExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsContactIdArchiveMutationKey() {
  return ['contacts', '/contacts/{contact_id}/archive', 'POST'] as const
}

export function getPostContactsContactIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contacts>['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPostContactsContactIdUnarchiveMutationKey() {
  return ['contacts', '/contacts/{contact_id}/unarchive', 'POST'] as const
}

export function getPostContactsContactIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['unarchive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['unarchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).unarchive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['unarchive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contacts>['unarchive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['unarchive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdUnarchiveMutationOptions<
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

export function getContactsIdBannersQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}/banners', params] as const
}

export function getContactsIdBannersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['banners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdBannersQueryKey>
  >({
    queryKey: getContactsIdBannersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .banners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsIdBanners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdBannersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['banners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdBannersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsIdBanners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdBannersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['banners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdBannersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactsIdBannersViewIdDismissMutationKey() {
  return ['contacts', '/contacts/{id}/banners/{view_id}/dismiss', 'POST'] as const
}

export function getPostContactsIdBannersViewIdDismissMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['banners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsIdBannersViewIdDismissMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .contacts(params)
        .banners(params2)
        .dismiss.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsIdBannersViewIdDismiss<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>['banners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']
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
  const mutationDefaults = getPostContactsIdBannersViewIdDismissMutationOptions<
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

export function getPostContactsContactIdBlockMutationKey() {
  return ['contacts', '/contacts/{contact_id}/block', 'POST'] as const
}

export function getPostContactsContactIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsContactIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsContactIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contacts>['block']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsContactIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getContactsIdMergeHistoriesQueryKey(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{id}/merge_histories', params, keyArgs] as const
}

export function getContactsIdMergeHistoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdMergeHistoriesQueryKey>
  >({
    queryKey: getContactsIdMergeHistoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .merge_histories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsIdMergeHistories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdMergeHistoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsIdMergeHistoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsIdMergeHistories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdMergeHistoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsIdMergeHistoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutContactsBulkMutationKey() {
  return ['contacts', '/contacts/bulk', 'PUT'] as const
}

export function getPutContactsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.bulk.put>[0]
      options?: Parameters<typeof client.contacts.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.bulk.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.bulk.put>[0]
          options?: Parameters<typeof client.contacts.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactsBulkMutationKey() {
  return ['contacts', '/contacts/bulk', 'POST'] as const
}

export function getPostContactsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.bulk.post>[0]
      options?: Parameters<typeof client.contacts.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.bulk.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.bulk.post>[0]
          options?: Parameters<typeof client.contacts.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactsBulkDeleteMutationKey() {
  return ['contacts', '/contacts/bulk/delete', 'POST'] as const
}

export function getPostContactsBulkDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.bulk.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.bulk.delete.post>[0]
      options?: Parameters<typeof client.contacts.bulk.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.bulk.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsBulkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contacts.bulk.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.bulk.delete.post>[0]
          options?: Parameters<typeof client.contacts.bulk.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsBulkDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsBulkIdQueryKey(params: Parameters<typeof client.contacts.bulk>[0]) {
  return ['contacts', '/contacts/bulk/{id}', params] as const
}

export function getContactsBulkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.bulk>[0],
  options?: Parameters<ReturnType<typeof client.contacts.bulk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsBulkIdQueryKey>
  >({
    queryKey: getContactsBulkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .bulk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsBulkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.bulk>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsBulkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.bulk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsBulkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsBulkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.bulk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsBulkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.bulk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsBulkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContentBulkActionsMutationKey() {
  return ['content', '/content/bulk_actions', 'POST'] as const
}

export function getPostContentBulkActionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.content.bulk_actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.content.bulk_actions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.content.bulk_actions.post>[0]
      options?: Parameters<typeof client.content.bulk_actions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContentBulkActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.content.bulk_actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContentBulkActions<
  TError = Exclude<Awaited<ReturnType<typeof client.content.bulk_actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.content.bulk_actions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.content.bulk_actions.post>[0]
          options?: Parameters<typeof client.content.bulk_actions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContentBulkActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContentSearchQueryKey(
  options?: Parameters<typeof client.content.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content', '/content/search', keyArgs] as const
}

export function getContentSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content.search.get>>['error'], null>,
>(options?: Parameters<typeof client.content.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentSearchQueryKey>
  >({
    queryKey: getContentSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.content.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentSearch<
  TData = Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentSearch<
  TData = Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContentSnippetsQueryKey(
  options?: Parameters<typeof client.content_snippets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_snippets', '/content_snippets', keyArgs] as const
}

export function getContentSnippetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.get>>['error'], null>,
>(options?: Parameters<typeof client.content_snippets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentSnippetsQueryKey>
  >({
    queryKey: getContentSnippetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.content_snippets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentSnippets<
  TData = Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContentSnippetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_snippets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentSnippetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentSnippets<
  TData = Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContentSnippetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_snippets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentSnippetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContentSnippetsMutationKey() {
  return ['content_snippets', '/content_snippets', 'POST'] as const
}

export function getPostContentSnippetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.content_snippets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.content_snippets.post>[0]
      options?: Parameters<typeof client.content_snippets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContentSnippetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.content_snippets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContentSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.content_snippets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.content_snippets.post>[0]
          options?: Parameters<typeof client.content_snippets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContentSnippetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContentSnippetsIdQueryKey(
  params: Parameters<typeof client.content_snippets>[0],
) {
  return ['content_snippets', '/content_snippets/{id}', params] as const
}

export function getContentSnippetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content_snippets>[0],
  options?: Parameters<ReturnType<typeof client.content_snippets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentSnippetsIdQueryKey>
  >({
    queryKey: getContentSnippetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .content_snippets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContentSnippetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content_snippets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSnippetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content_snippets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentSnippetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentSnippetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content_snippets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSnippetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content_snippets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentSnippetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContentSnippetsIdMutationKey() {
  return ['content_snippets', '/content_snippets/{id}', 'PUT'] as const
}

export function getPutContentSnippetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.content_snippets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.content_snippets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.content_snippets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.content_snippets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContentSnippetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.content_snippets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContentSnippetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.content_snippets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content_snippets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.content_snippets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.content_snippets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContentSnippetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContentSnippetsIdMutationKey() {
  return ['content_snippets', '/content_snippets/{id}', 'DELETE'] as const
}

export function getDeleteContentSnippetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.content_snippets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.content_snippets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.content_snippets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.content_snippets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContentSnippetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.content_snippets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContentSnippetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.content_snippets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content_snippets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.content_snippets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.content_snippets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContentSnippetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostContentSnippetsContentSnippetIdTagsMutationKey() {
  return ['content_snippets', '/content_snippets/{content_snippet_id}/tags', 'POST'] as const
}

export function getPostContentSnippetsContentSnippetIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.content_snippets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.content_snippets>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.content_snippets>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.content_snippets>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContentSnippetsContentSnippetIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.content_snippets(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContentSnippetsContentSnippetIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.content_snippets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content_snippets>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.content_snippets>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.content_snippets>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContentSnippetsContentSnippetIdTagsMutationOptions<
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

export function getDeleteContentSnippetsContentSnippetIdTagsIdMutationKey() {
  return ['content_snippets', '/content_snippets/{content_snippet_id}/tags/{id}', 'DELETE'] as const
}

export function getDeleteContentSnippetsContentSnippetIdTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.content_snippets>[0],
  params2: Parameters<ReturnType<typeof client.content_snippets>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContentSnippetsContentSnippetIdTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .content_snippets(params)
        .tags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContentSnippetsContentSnippetIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.content_snippets>[0],
  params2: Parameters<ReturnType<typeof client.content_snippets>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']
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
  const mutationDefaults = getDeleteContentSnippetsContentSnippetIdTagsIdMutationOptions<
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

export function getDynamicContentsQueryKey(
  options?: Parameters<typeof client.dynamic_contents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dynamic_contents', '/dynamic_contents', keyArgs] as const
}

export function getDynamicContentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.get>>['error'], null>,
>(options?: Parameters<typeof client.dynamic_contents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDynamicContentsQueryKey>
  >({
    queryKey: getDynamicContentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dynamic_contents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDynamicContents<
  TData = Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDynamicContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dynamic_contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDynamicContentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDynamicContents<
  TData = Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDynamicContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dynamic_contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDynamicContentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDynamicContentsMutationKey() {
  return ['dynamic_contents', '/dynamic_contents', 'POST'] as const
}

export function getPostDynamicContentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dynamic_contents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dynamic_contents.post>[0]
      options?: Parameters<typeof client.dynamic_contents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDynamicContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dynamic_contents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDynamicContents<
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dynamic_contents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dynamic_contents.post>[0]
          options?: Parameters<typeof client.dynamic_contents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDynamicContentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDynamicContentsIdQueryKey(
  params: Parameters<typeof client.dynamic_contents>[0],
) {
  return ['dynamic_contents', '/dynamic_contents/{id}', params] as const
}

export function getDynamicContentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dynamic_contents>[0],
  options?: Parameters<ReturnType<typeof client.dynamic_contents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDynamicContentsIdQueryKey>
  >({
    queryKey: getDynamicContentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dynamic_contents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDynamicContentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dynamic_contents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDynamicContentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dynamic_contents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDynamicContentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDynamicContentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dynamic_contents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDynamicContentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dynamic_contents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDynamicContentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDynamicContentsIdMutationKey() {
  return ['dynamic_contents', '/dynamic_contents/{id}', 'PUT'] as const
}

export function getPutDynamicContentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dynamic_contents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dynamic_contents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dynamic_contents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDynamicContentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dynamic_contents(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDynamicContentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dynamic_contents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dynamic_contents>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dynamic_contents>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDynamicContentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDynamicContentsIdMutationKey() {
  return ['dynamic_contents', '/dynamic_contents/{id}', 'DELETE'] as const
}

export function getDeleteDynamicContentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dynamic_contents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dynamic_contents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dynamic_contents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDynamicContentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dynamic_contents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDynamicContentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dynamic_contents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dynamic_contents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dynamic_contents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDynamicContentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsConversationIdTagsMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/tags', 'POST'] as const
}

export function getPostConversationsConversationIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdTagsMutationOptions<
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

export function getDeleteConversationsConversationIdTagsTagIdMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/tags/{tag_id}', 'DELETE'] as const
}

export function getDeleteConversationsConversationIdTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConversationIdTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConversationIdTagsTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']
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
  const mutationDefaults = getDeleteConversationsConversationIdTagsTagIdMutationOptions<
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

export function getConversationsQueryKey(options?: Parameters<typeof client.conversations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations', keyArgs] as const
}

export function getConversationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsQueryKey>
  >({
    queryKey: getConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsMutationKey() {
  return ['conversations', '/conversations', 'POST'] as const
}

export function getPostConversationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.post>[0]
      options?: Parameters<typeof client.conversations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.conversations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.post>[0]
          options?: Parameters<typeof client.conversations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsConversationIdQueryKey(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{conversation_id}', params, keyArgs] as const
}

export function getConversationsConversationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversationIdQueryKey>
  >({
    queryKey: getConversationsConversationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversationsConversationIdMutationKey() {
  return ['conversations', '/conversations/{conversation_id}', 'PUT'] as const
}

export function getPutConversationsConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsConversationIdMutationOptions<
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

export function getDeleteConversationsConversationIdMutationKey() {
  return ['conversations', '/conversations/{conversation_id}', 'DELETE'] as const
}

export function getDeleteConversationsConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversationsConversationIdMutationOptions<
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

export function getPostConversationsSearchMutationKey() {
  return ['conversations', '/conversations/search', 'POST'] as const
}

export function getPostConversationsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.search.post>[0]
      options?: Parameters<typeof client.conversations.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.search.post>[0]
          options?: Parameters<typeof client.conversations.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsConversationIdReplyMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/reply', 'POST'] as const
}

export function getPostConversationsConversationIdReplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdReplyMutationOptions<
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

export function getPostConversationsConversationIdPartsMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/parts', 'POST'] as const
}

export function getPostConversationsConversationIdPartsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['parts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['parts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['parts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['parts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdPartsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).parts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['parts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['parts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['parts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['parts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdPartsMutationOptions<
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

export function getPostConversationsConversationIdCustomersMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/customers', 'POST'] as const
}

export function getPostConversationsConversationIdCustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['customers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['customers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['customers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['customers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['customers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['customers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdCustomersMutationOptions<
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

export function getDeleteConversationsConversationIdCustomersContactIdMutationKey() {
  return [
    'conversations',
    '/conversations/{conversation_id}/customers/{contact_id}',
    'DELETE',
  ] as const
}

export function getDeleteConversationsConversationIdCustomersContactIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['customers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConversationIdCustomersContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversations(params)
        .customers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConversationIdCustomersContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  params2: Parameters<ReturnType<typeof client.conversations>['customers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']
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
  const mutationDefaults = getDeleteConversationsConversationIdCustomersContactIdMutationOptions<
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

export function getConversationsIdHandlingEventsQueryKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{id}/handling_events', params] as const
}

export function getConversationsIdHandlingEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['handling_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsIdHandlingEventsQueryKey>
  >({
    queryKey: getConversationsIdHandlingEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .handling_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsIdHandlingEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsIdHandlingEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['handling_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsIdHandlingEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsIdHandlingEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsIdHandlingEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['handling_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsIdHandlingEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsIdHitlEventsQueryKey(
  params: Parameters<typeof client.conversations>[0],
) {
  return ['conversations', '/conversations/{id}/hitl_events', params] as const
}

export function getConversationsIdHitlEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['hitl_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsIdHitlEventsQueryKey>
  >({
    queryKey: getConversationsIdHitlEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .hitl_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsIdHitlEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsIdHitlEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['hitl_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsIdHitlEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsIdHitlEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsIdHitlEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['hitl_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsIdHitlEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversationsIdSideConversationsQueryKey(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{id}/side_conversations', params, keyArgs] as const
}

export function getConversationsIdSideConversationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsIdSideConversationsQueryKey>
  >({
    queryKey: getConversationsIdSideConversationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .side_conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsIdSideConversations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsIdSideConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsIdSideConversationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsIdSideConversations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsIdSideConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsIdSideConversationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsConversationIdRatingMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/rating', 'POST'] as const
}

export function getPostConversationsConversationIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['rating']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['rating']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['rating']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['rating']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['rating']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['rating']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdRatingMutationOptions<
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

export function getPostConversationsRedactMutationKey() {
  return ['conversations', '/conversations/redact', 'POST'] as const
}

export function getPostConversationsRedactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.redact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.redact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.redact.post>[0]
      options?: Parameters<typeof client.conversations.redact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsRedactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.redact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsRedact<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.redact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.redact.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.redact.post>[0]
          options?: Parameters<typeof client.conversations.redact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsRedactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsIdMergeMutationKey() {
  return ['conversations', '/conversations/{id}/merge', 'POST'] as const
}

export function getPostConversationsIdMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['merge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['merge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['merge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['merge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsIdMergeMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsConversationIdConvertMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/convert', 'POST'] as const
}

export function getPostConversationsConversationIdConvertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['convert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['convert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['convert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['convert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).convert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdConvert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['convert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['convert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['convert']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['convert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdConvertMutationOptions<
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

export function getConversationsDeletedQueryKey(
  options?: Parameters<typeof client.conversations.deleted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/deleted', keyArgs] as const
}

export function getConversationsDeletedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.deleted.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.deleted.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.deleted.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsDeletedQueryKey>
  >({
    queryKey: getConversationsDeletedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.deleted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsDeleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.deleted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsDeletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsDeletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsDeleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.deleted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsDeletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsDeletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsStreamTokenMutationKey() {
  return ['conversations', '/conversations/stream/token', 'POST'] as const
}

export function getPostConversationsStreamTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.stream.token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.stream.token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.stream.token.post>[0]
      options?: Parameters<typeof client.conversations.stream.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsStreamTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.stream.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsStreamToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.stream.token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.stream.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.stream.token.post>[0]
          options?: Parameters<typeof client.conversations.stream.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsStreamTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteConversationsStreamTokenMutationKey() {
  return ['conversations', '/conversations/stream/token', 'DELETE'] as const
}

export function getDeleteConversationsStreamTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.stream.token.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.stream.token.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.conversations.stream.token.delete>[0]
      options: Parameters<typeof client.conversations.stream.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsStreamTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.stream.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsStreamToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.stream.token.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.stream.token.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.conversations.stream.token.delete>[0]
          options: Parameters<typeof client.conversations.stream.token.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversationsStreamTokenMutationOptions<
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

export function getConversationsAttributesQueryKey(
  options?: Parameters<typeof client.conversations.attributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/attributes', keyArgs] as const
}

export function getConversationsAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.attributes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.attributes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsAttributesQueryKey>
  >({
    queryKey: getConversationsAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.attributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.attributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsAttributesMutationKey() {
  return ['conversations', '/conversations/attributes', 'POST'] as const
}

export function getPostConversationsAttributesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.attributes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.attributes.post>[0]
      options?: Parameters<typeof client.conversations.attributes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.attributes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.attributes.post>[0]
          options?: Parameters<typeof client.conversations.attributes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsAttributesIdQueryKey(
  params: Parameters<typeof client.conversations.attributes>[0],
) {
  return ['conversations', '/conversations/attributes/{id}', params] as const
}

export function getConversationsAttributesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  options?: Parameters<ReturnType<typeof client.conversations.attributes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsAttributesIdQueryKey>
  >({
    queryKey: getConversationsAttributesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations
        .attributes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsAttributesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.attributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsAttributesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsAttributesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.attributes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsAttributesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversationsAttributesIdMutationKey() {
  return ['conversations', '/conversations/attributes/{id}', 'PUT'] as const
}

export function getPutConversationsAttributesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.attributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.attributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.attributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsAttributesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.attributes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations.attributes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.attributes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsAttributesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConversationsAttributesIdMutationKey() {
  return ['conversations', '/conversations/attributes/{id}', 'DELETE'] as const
}

export function getDeleteConversationsAttributesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.attributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.attributes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.attributes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsAttributesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.attributes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations.attributes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversations.attributes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversationsAttributesIdMutationOptions<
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

export function getPostConversationsAttributesIdOptionsMutationKey() {
  return ['conversations', '/conversations/attributes/{id}/options', 'POST'] as const
}

export function getPostConversationsAttributesIdOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.attributes>['options']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations.attributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['options']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.attributes>['options']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.attributes>['options']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsAttributesIdOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .attributes(params)
        .options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsAttributesIdOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.attributes>['options']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversations.attributes>['options']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations.attributes>['options']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.conversations.attributes>['options']['post']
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
  const mutationDefaults = getPostConversationsAttributesIdOptionsMutationOptions<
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

export function getPutConversationsAttributesIdOptionsOptionIdMutationKey() {
  return ['conversations', '/conversations/attributes/{id}/options/{option_id}', 'PUT'] as const
}

export function getPutConversationsAttributesIdOptionsOptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  params2: Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsAttributesIdOptionsOptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .attributes(params)
        .options(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsAttributesIdOptionsOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  params2: Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']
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
  const mutationDefaults = getPutConversationsAttributesIdOptionsOptionIdMutationOptions<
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

export function getDeleteConversationsAttributesIdOptionsOptionIdMutationKey() {
  return ['conversations', '/conversations/attributes/{id}/options/{option_id}', 'DELETE'] as const
}

export function getDeleteConversationsAttributesIdOptionsOptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  params2: Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsAttributesIdOptionsOptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .attributes(params)
        .options(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsAttributesIdOptionsOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations.attributes>[0],
  params2: Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['delete']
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
  const mutationDefaults = getDeleteConversationsAttributesIdOptionsOptionIdMutationOptions<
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

export function getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey(
  params: Parameters<typeof client.custom_object_instances>[0],
  options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}',
    params,
    keyArgs,
  ] as const
}

export function getCustomObjectInstancesCustomObjectTypeIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey>
  >({
    queryKey: getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_object_instances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomObjectInstancesCustomObjectTypeIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomObjectInstancesCustomObjectTypeIdentifierQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomObjectInstancesCustomObjectTypeIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomObjectInstancesCustomObjectTypeIdentifierQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCustomObjectInstancesCustomObjectTypeIdentifierMutationKey() {
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}',
    'POST',
  ] as const
}

export function getPostCustomObjectInstancesCustomObjectTypeIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_object_instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_object_instances>['post']>[0]
      options?: Parameters<ReturnType<typeof client.custom_object_instances>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomObjectInstancesCustomObjectTypeIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_object_instances(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomObjectInstancesCustomObjectTypeIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custom_object_instances>['post']>[0]
          options?: Parameters<ReturnType<typeof client.custom_object_instances>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomObjectInstancesCustomObjectTypeIdentifierMutationOptions<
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

export function getDeleteCustomObjectInstancesCustomObjectTypeIdentifierMutationKey() {
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}',
    'DELETE',
  ] as const
}

export function getDeleteCustomObjectInstancesCustomObjectTypeIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_object_instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custom_object_instances>['delete']>[0]
      options: Parameters<ReturnType<typeof client.custom_object_instances>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomObjectInstancesCustomObjectTypeIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_object_instances(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomObjectInstancesCustomObjectTypeIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.custom_object_instances>['delete']>[0]
          options: Parameters<ReturnType<typeof client.custom_object_instances>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomObjectInstancesCustomObjectTypeIdentifierMutationOptions<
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

export function getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey(
  params: Parameters<typeof client.custom_object_instances>[0],
  params2: Parameters<ReturnType<typeof client.custom_object_instances>>[0],
) {
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
    params,
    params2,
  ] as const
}

export function getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  params2: Parameters<ReturnType<typeof client.custom_object_instances>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey
    >
  >({
    queryKey: getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_object_instances(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  params2: Parameters<ReturnType<typeof client.custom_object_instances>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  params2: Parameters<ReturnType<typeof client.custom_object_instances>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdMutationKey() {
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
    'DELETE',
  ] as const
}

export function getDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  params2: Parameters<ReturnType<typeof client.custom_object_instances>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .custom_object_instances(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom_object_instances>[0],
  params2: Parameters<ReturnType<typeof client.custom_object_instances>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']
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
    getDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdMutationOptions<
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

export function getDataAttributesQueryKey(
  options?: Parameters<typeof client.data_attributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data_attributes', '/data_attributes', keyArgs] as const
}

export function getDataAttributesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.get>>['error'], null>,
>(options?: Parameters<typeof client.data_attributes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataAttributesQueryKey>
  >({
    queryKey: getDataAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data_attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataAttributes<
  TData = Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataAttributes<
  TData = Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDataAttributesMutationKey() {
  return ['data_attributes', '/data_attributes', 'POST'] as const
}

export function getPostDataAttributesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.data_attributes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.data_attributes.post>[0]
      options?: Parameters<typeof client.data_attributes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.data_attributes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.data_attributes.post>[0]
          options?: Parameters<typeof client.data_attributes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDataAttributesDataAttributeIdMutationKey() {
  return ['data_attributes', '/data_attributes/{data_attribute_id}', 'PUT'] as const
}

export function getPutDataAttributesDataAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data_attributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_attributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.data_attributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.data_attributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataAttributesDataAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_attributes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDataAttributesDataAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data_attributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_attributes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.data_attributes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.data_attributes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDataAttributesDataAttributeIdMutationOptions<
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

export function getDataConnectorsQueryKey(
  options?: Parameters<typeof client.data_connectors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data_connectors', '/data_connectors', keyArgs] as const
}

export function getDataConnectorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.get>>['error'], null>,
>(options?: Parameters<typeof client.data_connectors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataConnectorsQueryKey>
  >({
    queryKey: getDataConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data_connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataConnectors<
  TData = Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataConnectors<
  TData = Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDataConnectorsMutationKey() {
  return ['data_connectors', '/data_connectors', 'POST'] as const
}

export function getPostDataConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.data_connectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.data_connectors.post>[0]
      options?: Parameters<typeof client.data_connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataConnectors<
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.data_connectors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.data_connectors.post>[0]
          options?: Parameters<typeof client.data_connectors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataConnectorsIdQueryKey(
  params: Parameters<typeof client.data_connectors>[0],
  options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data_connectors', '/data_connectors/{id}', params, keyArgs] as const
}

export function getDataConnectorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataConnectorsIdQueryKey>
  >({
    queryKey: getDataConnectorsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_connectors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataConnectorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataConnectorsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDataConnectorsIdMutationKey() {
  return ['data_connectors', '/data_connectors/{id}', 'DELETE'] as const
}

export function getDeleteDataConnectorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data_connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_connectors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.data_connectors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.data_connectors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataConnectorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_connectors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_connectors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.data_connectors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.data_connectors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDataConnectorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDataConnectorsIdMutationKey() {
  return ['data_connectors', '/data_connectors/{id}', 'PATCH'] as const
}

export function getPatchDataConnectorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data_connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_connectors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.data_connectors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.data_connectors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDataConnectorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_connectors(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDataConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_connectors>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.data_connectors>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.data_connectors>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDataConnectorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataConnectorsDataConnectorIdExecutionResultsQueryKey(
  params: Parameters<typeof client.data_connectors>[0],
  options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data_connectors',
    '/data_connectors/{data_connector_id}/execution_results',
    params,
    keyArgs,
  ] as const
}

export function getDataConnectorsDataConnectorIdExecutionResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsQueryKey>
  >({
    queryKey: getDataConnectorsDataConnectorIdExecutionResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_connectors(params)
        .execution_results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataConnectorsDataConnectorIdExecutionResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataConnectorsDataConnectorIdExecutionResultsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataConnectorsDataConnectorIdExecutionResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataConnectorsDataConnectorIdExecutionResultsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0],
) {
  return [
    'data_connectors',
    '/data_connectors/{data_connector_id}/execution_results/{id}',
    params,
    params2,
  ] as const
}

export function getDataConnectorsDataConnectorIdExecutionResultsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey>
  >({
    queryKey: getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_connectors(params)
        .execution_results(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataConnectorsDataConnectorIdExecutionResultsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataConnectorsDataConnectorIdExecutionResultsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataConnectorsDataConnectorIdExecutionResultsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataConnectorsDataConnectorIdExecutionResultsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataConnectorsIdVersionsQueryKey(
  params: Parameters<typeof client.data_connectors>[0],
  options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data_connectors', '/data_connectors/{id}/versions', params, keyArgs] as const
}

export function getDataConnectorsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataConnectorsIdVersionsQueryKey>
  >({
    queryKey: getDataConnectorsIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_connectors(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataConnectorsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataConnectorsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataConnectorsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataConnectorsIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataConnectorsIdVersionsVersionIdQueryKey(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
) {
  return [
    'data_connectors',
    '/data_connectors/{id}/versions/{version_id}',
    params,
    params2,
  ] as const
}

export function getDataConnectorsIdVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataConnectorsIdVersionsVersionIdQueryKey>
  >({
    queryKey: getDataConnectorsIdVersionsVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_connectors(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataConnectorsIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataConnectorsIdVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataConnectorsIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataConnectorsIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataConnectorsIdVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDataConnectorsIdVersionsVersionIdMutationKey() {
  return ['data_connectors', '/data_connectors/{id}/versions/{version_id}', 'PATCH'] as const
}

export function getPatchDataConnectorsIdVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDataConnectorsIdVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .data_connectors(params)
        .versions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDataConnectorsIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.data_connectors>[0],
  params2: Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']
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
  const mutationDefaults = getPatchDataConnectorsIdVersionsVersionIdMutationOptions<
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

export function getEventsQueryKey(options: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options: Parameters<typeof client.events.get>[0]) {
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
        fetch: { ...options.fetch, signal },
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.post>[0]
          options?: Parameters<typeof client.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsSummariesMutationKey() {
  return ['events', '/events/summaries', 'POST'] as const
}

export function getPostEventsSummariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.summaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.summaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.summaries.post>[0]
      options?: Parameters<typeof client.events.summaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.summaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.events.summaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.summaries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.summaries.post>[0]
          options?: Parameters<typeof client.events.summaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsSummariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportContentDataMutationKey() {
  return ['export', '/export/content/data', 'POST'] as const
}

export function getPostExportContentDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.export.content.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.export.content.data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.export.content.data.post>[0]
      options?: Parameters<typeof client.export.content.data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportContentDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export.content.data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportContentData<
  TError = Exclude<Awaited<ReturnType<typeof client.export.content.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.export.content.data.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.export.content.data.post>[0]
          options?: Parameters<typeof client.export.content.data.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportContentDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportContentDataJobIdentifierQueryKey(
  params: Parameters<typeof client.export.content.data>[0],
) {
  return ['export', '/export/content/data/{job_identifier}', params] as const
}

export function getExportContentDataJobIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.content.data>[0],
  options?: Parameters<ReturnType<typeof client.export.content.data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportContentDataJobIdentifierQueryKey>
  >({
    queryKey: getExportContentDataJobIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.content
        .data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportContentDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.content.data>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportContentDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.content.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportContentDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportContentDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.content.data>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportContentDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.content.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportContentDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostExportCancelJobIdentifierMutationKey() {
  return ['export', '/export/cancel/{job_identifier}', 'POST'] as const
}

export function getPostExportCancelJobIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.cancel>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.export.cancel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.cancel>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.export.cancel>['post']>[0]
      options?: Parameters<ReturnType<typeof client.export.cancel>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportCancelJobIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export.cancel(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportCancelJobIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.cancel>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.export.cancel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.cancel>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.export.cancel>['post']>[0]
          options?: Parameters<ReturnType<typeof client.export.cancel>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportCancelJobIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getDownloadContentDataJobIdentifierQueryKey(
  params: Parameters<typeof client.download.content.data>[0],
) {
  return ['download', '/download/content/data/{job_identifier}', params] as const
}

export function getDownloadContentDataJobIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.content.data>[0],
  options?: Parameters<ReturnType<typeof client.download.content.data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDownloadContentDataJobIdentifierQueryKey>
  >({
    queryKey: getDownloadContentDataJobIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.download.content
        .data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDownloadContentDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.content.data>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDownloadContentDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.download.content.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDownloadContentDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDownloadContentDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.content.data>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDownloadContentDataJobIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.download.content.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDownloadContentDataJobIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getJobsStatusJobIdQueryKey(params: Parameters<typeof client.jobs.status>[0]) {
  return ['jobs', '/jobs/status/{job_id}', params] as const
}

export function getJobsStatusJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs.status>[0],
  options?: Parameters<ReturnType<typeof client.jobs.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsStatusJobIdQueryKey>
  >({
    queryKey: getJobsStatusJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs.status>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsStatusJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsStatusJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs.status>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsStatusJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsStatusJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMessagesMutationKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function getPostMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.messages.post>[0]
          options?: Parameters<typeof client.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesWhatsappStatusQueryKey(
  options: Parameters<typeof client.messages.whatsapp.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/whatsapp/status', keyArgs] as const
}

export function getMessagesWhatsappStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>['error'], null>,
>(options: Parameters<typeof client.messages.whatsapp.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesWhatsappStatusQueryKey>
  >({
    queryKey: getMessagesWhatsappStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.whatsapp.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesWhatsappStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesWhatsappStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.whatsapp.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMessagesWhatsappStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagesWhatsappStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesWhatsappStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.whatsapp.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMessagesWhatsappStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMessagesStatusQueryKey(
  options: Parameters<typeof client.messages.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/status', keyArgs] as const
}

export function getMessagesStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.status.get>>['error'], null>,
>(options: Parameters<typeof client.messages.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesStatusQueryKey>
  >({
    queryKey: getMessagesStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMessagesStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMessagesStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNewsNewsItemsQueryKey(
  options?: Parameters<typeof client.news.news_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['news', '/news/news_items', keyArgs] as const
}

export function getNewsNewsItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.get>>['error'], null>,
>(options?: Parameters<typeof client.news.news_items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewsNewsItemsQueryKey>
  >({
    queryKey: getNewsNewsItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.news.news_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNewsNewsItems<
  TData = Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.news_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNewsNewsItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNewsNewsItems<
  TData = Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.news_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNewsNewsItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNewsNewsItemsMutationKey() {
  return ['news', '/news/news_items', 'POST'] as const
}

export function getPostNewsNewsItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.news.news_items.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.news.news_items.post>[0]
      options?: Parameters<typeof client.news.news_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNewsNewsItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.news.news_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNewsNewsItems<
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.news.news_items.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.news.news_items.post>[0]
          options?: Parameters<typeof client.news.news_items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNewsNewsItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNewsNewsItemsNewsItemIdQueryKey(
  params: Parameters<typeof client.news.news_items>[0],
) {
  return ['news', '/news/news_items/{news_item_id}', params] as const
}

export function getNewsNewsItemsNewsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.news_items>[0],
  options?: Parameters<ReturnType<typeof client.news.news_items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNewsNewsItemsNewsItemIdQueryKey>
  >({
    queryKey: getNewsNewsItemsNewsItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.news
        .news_items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNewsNewsItemsNewsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.news_items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsItemsNewsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.news_items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNewsNewsItemsNewsItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNewsNewsItemsNewsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.news_items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsItemsNewsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.news_items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNewsNewsItemsNewsItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNewsNewsItemsNewsItemIdMutationKey() {
  return ['news', '/news/news_items/{news_item_id}', 'PUT'] as const
}

export function getPutNewsNewsItemsNewsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.news.news_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.news.news_items>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.news.news_items>['put']>[0]
      options?: Parameters<ReturnType<typeof client.news.news_items>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNewsNewsItemsNewsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.news.news_items(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNewsNewsItemsNewsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.news.news_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.news_items>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.news.news_items>['put']>[0]
          options?: Parameters<ReturnType<typeof client.news.news_items>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNewsNewsItemsNewsItemIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteNewsNewsItemsNewsItemIdMutationKey() {
  return ['news', '/news/news_items/{news_item_id}', 'DELETE'] as const
}

export function getDeleteNewsNewsItemsNewsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.news.news_items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.news.news_items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.news.news_items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.news.news_items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNewsNewsItemsNewsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.news.news_items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNewsNewsItemsNewsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.news.news_items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.news_items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.news.news_items>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.news.news_items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNewsNewsItemsNewsItemIdMutationOptions<TError, TOnMutateResult>(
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

export function getNewsNewsfeedsNewsfeedIdItemsQueryKey(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['news', '/news/newsfeeds/{newsfeed_id}/items', params, keyArgs] as const
}

export function getNewsNewsfeedsNewsfeedIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNewsNewsfeedsNewsfeedIdItemsQueryKey>
  >({
    queryKey: getNewsNewsfeedsNewsfeedIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.news
        .newsfeeds(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNewsNewsfeedsNewsfeedIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsfeedsNewsfeedIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNewsNewsfeedsNewsfeedIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNewsNewsfeedsNewsfeedIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsfeedsNewsfeedIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNewsNewsfeedsNewsfeedIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNewsNewsfeedsQueryKey(
  options?: Parameters<typeof client.news.newsfeeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['news', '/news/newsfeeds', keyArgs] as const
}

export function getNewsNewsfeedsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.newsfeeds.get>>['error'], null>,
>(options?: Parameters<typeof client.news.newsfeeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNewsNewsfeedsQueryKey>
  >({
    queryKey: getNewsNewsfeedsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.news.newsfeeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNewsNewsfeeds<
  TData = Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.newsfeeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsfeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.newsfeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNewsNewsfeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNewsNewsfeeds<
  TData = Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.newsfeeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsfeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.newsfeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNewsNewsfeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNewsNewsfeedsNewsfeedIdQueryKey(
  params: Parameters<typeof client.news.newsfeeds>[0],
) {
  return ['news', '/news/newsfeeds/{newsfeed_id}', params] as const
}

export function getNewsNewsfeedsNewsfeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: Parameters<ReturnType<typeof client.news.newsfeeds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNewsNewsfeedsNewsfeedIdQueryKey>
  >({
    queryKey: getNewsNewsfeedsNewsfeedIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.news
        .newsfeeds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNewsNewsfeedsNewsfeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsfeedsNewsfeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.newsfeeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNewsNewsfeedsNewsfeedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNewsNewsfeedsNewsfeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.news.newsfeeds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNewsNewsfeedsNewsfeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.newsfeeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNewsNewsfeedsNewsfeedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotesNoteIdQueryKey(params: Parameters<typeof client.notes>[0]) {
  return ['notes', '/notes/{note_id}', params] as const
}

export function getNotesNoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.notes>[0],
  options?: Parameters<ReturnType<typeof client.notes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotesNoteIdQueryKey>
  >({
    queryKey: getNotesNoteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.notes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotesNoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotesNoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.notes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotesNoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotesNoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteNotesNoteIdMutationKey() {
  return ['notes', '/notes/{note_id}', 'DELETE'] as const
}

export function getDeleteNotesNoteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotesNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotesNoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.notes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotesNoteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSegmentsQueryKey(options?: Parameters<typeof client.segments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments', keyArgs] as const
}

export function getSegmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsQueryKey>
  >({
    queryKey: getSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSegmentsSegmentIdQueryKey(
  params: Parameters<typeof client.segments>[0],
  options?: Parameters<ReturnType<typeof client.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/{segment_id}', params, keyArgs] as const
}

export function getSegmentsSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.segments>[0],
  options?: Parameters<ReturnType<typeof client.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsSegmentIdQueryKey>
  >({
    queryKey: getSegmentsSegmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionTypesQueryKey() {
  return ['subscription_types', '/subscription_types'] as const
}

export function getSubscriptionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription_types.get>>['error'], null>,
>(options?: Parameters<typeof client.subscription_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscription_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionTypesQueryKey>
  >({
    queryKey: getSubscriptionTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscription_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscription_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscription_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubscriptionTypesIdQueryKey(
  params: Parameters<typeof client.subscription_types>[0],
) {
  return ['subscription_types', '/subscription_types/{id}', params] as const
}

export function getSubscriptionTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscription_types>[0],
  options?: Parameters<ReturnType<typeof client.subscription_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionTypesIdQueryKey>
  >({
    queryKey: getSubscriptionTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscription_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscription_types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscription_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscription_types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscription_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPhoneCallRedirectsMutationKey() {
  return ['phone_call_redirects', '/phone_call_redirects', 'POST'] as const
}

export function getPostPhoneCallRedirectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_call_redirects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone_call_redirects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone_call_redirects.post>[0]
      options?: Parameters<typeof client.phone_call_redirects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneCallRedirectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_call_redirects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneCallRedirects<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_call_redirects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.phone_call_redirects.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.phone_call_redirects.post>[0]
          options?: Parameters<typeof client.phone_call_redirects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneCallRedirectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallsQueryKey(options?: Parameters<typeof client.calls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calls', '/calls', keyArgs] as const
}

export function getCallsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(options?: Parameters<typeof client.calls.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallsQueryKey>
  >({
    queryKey: getCallsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCalls<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCalls<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCallsCallIdQueryKey(params: Parameters<typeof client.calls>[0]) {
  return ['calls', '/calls/{call_id}', params] as const
}

export function getCallsCallIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calls>[0],
  options?: Parameters<ReturnType<typeof client.calls>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallsCallIdQueryKey>
  >({
    queryKey: getCallsCallIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .calls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallsCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsCallIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallsCallIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallsCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsCallIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallsCallIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCallsCallIdRecordingQueryKey(params: Parameters<typeof client.calls>[0]) {
  return ['calls', '/calls/{call_id}/recording', params] as const
}

export function getCallsCallIdRecordingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: Parameters<ReturnType<typeof client.calls>['recording']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallsCallIdRecordingQueryKey>
  >({
    queryKey: getCallsCallIdRecordingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .calls(params)
        .recording.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallsCallIdRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsCallIdRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCallsCallIdRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCallsCallIdRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsCallIdRecordingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['recording']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCallsCallIdRecordingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCallsIdTranscriptQueryKey(params: Parameters<typeof client.calls>[0]) {
  return ['calls', '/calls/{id}/transcript', params] as const
}

export function getCallsIdTranscriptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: Parameters<ReturnType<typeof client.calls>['transcript']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallsIdTranscriptQueryKey>
  >({
    queryKey: getCallsIdTranscriptQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .calls(params)
        .transcript.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCallsIdTranscript<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsIdTranscriptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['transcript']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallsIdTranscriptQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallsIdTranscript<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsIdTranscriptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['transcript']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallsIdTranscriptQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCallsSearchMutationKey() {
  return ['calls', '/calls/search', 'POST'] as const
}

export function getPostCallsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calls.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.calls.search.post>[0]
      options?: Parameters<typeof client.calls.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.calls.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.calls.search.post>[0]
          options?: Parameters<typeof client.calls.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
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

export function getTagsTagIdQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{tag_id}', params] as const
}

export function getTagsTagIdQueryOptions<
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
    ReturnType<typeof getTagsTagIdQueryKey>
  >({
    queryKey: getTagsTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagId<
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
        ReturnType<typeof getTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagId<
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
        ReturnType<typeof getTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tag_id}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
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
    mutationKey: getDeleteTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagId<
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
  const mutationDefaults = getDeleteTagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsQueryKey() {
  return ['teams', '/teams'] as const
}

export function getTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsQueryKey>
  >({
    queryKey: getTeamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsTeamIdQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{team_id}', params] as const
}

export function getTeamsTeamIdQueryOptions<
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
    ReturnType<typeof getTeamsTeamIdQueryKey>
  >({
    queryKey: getTeamsTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamId<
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
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamId<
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
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamsTeamIdMetricsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id}/metrics', params, keyArgs] as const
}

export function getTeamsTeamIdMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdMetricsQueryKey>
  >({
    queryKey: getTeamsTeamIdMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdMetricsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdMetricsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTicketStatesQueryKey() {
  return ['ticket_states', '/ticket_states'] as const
}

export function getTicketStatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_states.get>>['error'], null>,
>(options?: Parameters<typeof client.ticket_states.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTicketStatesQueryKey>
  >({
    queryKey: getTicketStatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ticket_states.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTicketStates<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_states.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTicketStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTicketStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTicketStates<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_states.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTicketStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTicketStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTicketTypesTicketTypeIdAttributesMutationKey() {
  return ['ticket_types', '/ticket_types/{ticket_type_id}/attributes', 'POST'] as const
}

export function getPostTicketTypesTicketTypeIdAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ticket_types>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ticket_types>['attributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ticket_types>['attributes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ticket_types>['attributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketTypesTicketTypeIdAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ticket_types(params).attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketTypesTicketTypeIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ticket_types>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ticket_types>['attributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ticket_types>['attributes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ticket_types>['attributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketTypesTicketTypeIdAttributesMutationOptions<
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

export function getPutTicketTypesTicketTypeIdAttributesAttributeIdMutationKey() {
  return [
    'ticket_types',
    '/ticket_types/{ticket_type_id}/attributes/{attribute_id}',
    'PUT',
  ] as const
}

export function getPutTicketTypesTicketTypeIdAttributesAttributeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ticket_types>[0],
  params2: Parameters<ReturnType<typeof client.ticket_types>['attributes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTicketTypesTicketTypeIdAttributesAttributeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ticket_types(params)
        .attributes(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTicketTypesTicketTypeIdAttributesAttributeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ticket_types>[0],
  params2: Parameters<ReturnType<typeof client.ticket_types>['attributes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']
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
  const mutationDefaults = getPutTicketTypesTicketTypeIdAttributesAttributeIdMutationOptions<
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

export function getTicketTypesQueryKey() {
  return ['ticket_types', '/ticket_types'] as const
}

export function getTicketTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.get>>['error'], null>,
>(options?: Parameters<typeof client.ticket_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTicketTypesQueryKey>
  >({
    queryKey: getTicketTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ticket_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTicketTypes<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTicketTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTicketTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTicketTypes<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTicketTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTicketTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTicketTypesMutationKey() {
  return ['ticket_types', '/ticket_types', 'POST'] as const
}

export function getPostTicketTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ticket_types.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ticket_types.post>[0]
      options?: Parameters<typeof client.ticket_types.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ticket_types.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ticket_types.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ticket_types.post>[0]
          options?: Parameters<typeof client.ticket_types.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTicketTypesTicketTypeIdQueryKey(
  params: Parameters<typeof client.ticket_types>[0],
) {
  return ['ticket_types', '/ticket_types/{ticket_type_id}', params] as const
}

export function getTicketTypesTicketTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ticket_types>[0],
  options?: Parameters<ReturnType<typeof client.ticket_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTicketTypesTicketTypeIdQueryKey>
  >({
    queryKey: getTicketTypesTicketTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ticket_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTicketTypesTicketTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ticket_types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTicketTypesTicketTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ticket_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTicketTypesTicketTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTicketTypesTicketTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ticket_types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTicketTypesTicketTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ticket_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTicketTypesTicketTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTicketTypesTicketTypeIdMutationKey() {
  return ['ticket_types', '/ticket_types/{ticket_type_id}', 'PUT'] as const
}

export function getPutTicketTypesTicketTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ticket_types>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ticket_types>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ticket_types>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ticket_types>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTicketTypesTicketTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ticket_types(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTicketTypesTicketTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ticket_types>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ticket_types>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ticket_types>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ticket_types>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTicketTypesTicketTypeIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostTicketsTicketIdReplyMutationKey() {
  return ['tickets', '/tickets/{ticket_id}/reply', 'POST'] as const
}

export function getPostTicketsTicketIdReplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tickets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tickets>['reply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tickets>['reply']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tickets>['reply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsTicketIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketsTicketIdReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['reply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tickets>['reply']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tickets>['reply']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsTicketIdReplyMutationOptions<TError, TOnMutateResult>(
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

export function getPostTicketsTicketIdTagsMutationKey() {
  return ['tickets', '/tickets/{ticket_id}/tags', 'POST'] as const
}

export function getPostTicketsTicketIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tickets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tickets>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tickets>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tickets>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsTicketIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketsTicketIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tickets>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tickets>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsTicketIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTicketsTicketIdTagsTagIdMutationKey() {
  return ['tickets', '/tickets/{ticket_id}/tags/{tag_id}', 'DELETE'] as const
}

export function getDeleteTicketsTicketIdTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  params2: Parameters<ReturnType<typeof client.tickets>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTicketsTicketIdTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTicketsTicketIdTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  params2: Parameters<ReturnType<typeof client.tickets>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTicketsTicketIdTagsTagIdMutationOptions<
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

export function getPostTicketsTicketIdLinkedConversationsMutationKey() {
  return ['tickets', '/tickets/{ticket_id}/linked_conversations', 'POST'] as const
}

export function getPostTicketsTicketIdLinkedConversationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tickets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tickets>['linked_conversations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tickets>['linked_conversations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsTicketIdLinkedConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).linked_conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketsTicketIdLinkedConversations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tickets>['linked_conversations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tickets>['linked_conversations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsTicketIdLinkedConversationsMutationOptions<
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

export function getDeleteTicketsTicketIdLinkedConversationsIdMutationKey() {
  return ['tickets', '/tickets/{ticket_id}/linked_conversations/{id}', 'DELETE'] as const
}

export function getDeleteTicketsTicketIdLinkedConversationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  params2: Parameters<ReturnType<typeof client.tickets>['linked_conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTicketsTicketIdLinkedConversationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tickets(params)
        .linked_conversations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTicketsTicketIdLinkedConversationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  params2: Parameters<ReturnType<typeof client.tickets>['linked_conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']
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
  const mutationDefaults = getDeleteTicketsTicketIdLinkedConversationsIdMutationOptions<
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

export function getPostTicketsMutationKey() {
  return ['tickets', '/tickets', 'POST'] as const
}

export function getPostTicketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tickets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tickets.post>[0]
      options?: Parameters<typeof client.tickets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tickets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tickets.post>[0]
          options?: Parameters<typeof client.tickets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTicketsEnqueueMutationKey() {
  return ['tickets', '/tickets/enqueue', 'POST'] as const
}

export function getPostTicketsEnqueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.enqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tickets.enqueue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tickets.enqueue.post>[0]
      options?: Parameters<typeof client.tickets.enqueue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsEnqueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets.enqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketsEnqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.enqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tickets.enqueue.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tickets.enqueue.post>[0]
          options?: Parameters<typeof client.tickets.enqueue.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsEnqueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTicketsTicketIdQueryKey(params: Parameters<typeof client.tickets>[0]) {
  return ['tickets', '/tickets/{ticket_id}', params] as const
}

export function getTicketsTicketIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: Parameters<ReturnType<typeof client.tickets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTicketsTicketIdQueryKey>
  >({
    queryKey: getTicketsTicketIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tickets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTicketsTicketIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTicketsTicketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTicketsTicketIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTicketsTicketIdMutationKey() {
  return ['tickets', '/tickets/{ticket_id}', 'PUT'] as const
}

export function getPutTicketsTicketIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tickets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tickets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tickets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTicketsTicketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTicketsTicketId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tickets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.tickets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTicketsTicketIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTicketsTicketIdMutationKey() {
  return ['tickets', '/tickets/{ticket_id}', 'DELETE'] as const
}

export function getDeleteTicketsTicketIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tickets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tickets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tickets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tickets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTicketsTicketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTicketsTicketId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tickets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tickets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTicketsTicketIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTicketsTicketIdChangeTypeMutationKey() {
  return ['tickets', '/tickets/{ticket_id}/change_type', 'POST'] as const
}

export function getPostTicketsTicketIdChangeTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['change_type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tickets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tickets>['change_type']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tickets>['change_type']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tickets>['change_type']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsTicketIdChangeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets(params).change_type.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketsTicketIdChangeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['change_type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tickets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tickets>['change_type']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tickets>['change_type']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tickets>['change_type']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsTicketIdChangeTypeMutationOptions<TError, TOnMutateResult>(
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

export function getPostTicketsSearchMutationKey() {
  return ['tickets', '/tickets/search', 'POST'] as const
}

export function getPostTicketsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tickets.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tickets.search.post>[0]
      options?: Parameters<typeof client.tickets.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTicketsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tickets.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTicketsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tickets.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tickets.search.post>[0]
          options?: Parameters<typeof client.tickets.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTicketsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVisitorsQueryKey(options: Parameters<typeof client.visitors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['visitors', '/visitors', keyArgs] as const
}

export function getVisitorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.get>>['error'], null>,
>(options: Parameters<typeof client.visitors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVisitorsQueryKey>
  >({
    queryKey: getVisitorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.visitors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVisitors<
  TData = Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVisitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.visitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVisitorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVisitors<
  TData = Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVisitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.visitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVisitorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVisitorsMutationKey() {
  return ['visitors', '/visitors', 'PUT'] as const
}

export function getPutVisitorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.visitors.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.visitors.put>[0]
      options?: Parameters<typeof client.visitors.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVisitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.visitors.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVisitors<
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.visitors.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.visitors.put>[0]
          options?: Parameters<typeof client.visitors.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVisitorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVisitorsConvertMutationKey() {
  return ['visitors', '/visitors/convert', 'POST'] as const
}

export function getPostVisitorsConvertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.visitors.convert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.visitors.convert.post>[0]
      options?: Parameters<typeof client.visitors.convert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVisitorsConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.visitors.convert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVisitorsConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.visitors.convert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.visitors.convert.post>[0]
          options?: Parameters<typeof client.visitors.convert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVisitorsConvertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBrandsQueryKey() {
  return ['brands', '/brands'] as const
}

export function getBrandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brands.get>>['error'], null>,
>(options?: Parameters<typeof client.brands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandsQueryKey>
  >({
    queryKey: getBrandsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.brands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBrands<
  TData = Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.brands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrands<
  TData = Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.brands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBrandsIdQueryKey(params: Parameters<typeof client.brands>[0]) {
  return ['brands', '/brands/{id}', params] as const
}

export function getBrandsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.brands>[0],
  options?: Parameters<ReturnType<typeof client.brands>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandsIdQueryKey>
  >({
    queryKey: getBrandsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .brands(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBrandsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.brands>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrandsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.brands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrandsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrandsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.brands>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBrandsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.brands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrandsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailsQueryKey() {
  return ['emails', '/emails'] as const
}

export function getEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsQueryKey>
  >({
    queryKey: getEmailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailsIdQueryKey(params: Parameters<typeof client.emails>[0]) {
  return ['emails', '/emails/{id}', params] as const
}

export function getEmailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsIdQueryKey>
  >({
    queryKey: getEmailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFinVoiceRegisterMutationKey() {
  return ['fin_voice', '/fin_voice/register', 'POST'] as const
}

export function getPostFinVoiceRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fin_voice.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fin_voice.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fin_voice.register.post>[0]
      options?: Parameters<typeof client.fin_voice.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFinVoiceRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fin_voice.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinVoiceRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.fin_voice.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.fin_voice.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.fin_voice.register.post>[0]
          options?: Parameters<typeof client.fin_voice.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFinVoiceRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFinVoiceCollectIdQueryKey(
  params: Parameters<typeof client.fin_voice.collect>[0],
) {
  return ['fin_voice', '/fin_voice/collect/{id}', params] as const
}

export function getFinVoiceCollectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.collect>[0],
  options?: Parameters<ReturnType<typeof client.fin_voice.collect>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinVoiceCollectIdQueryKey>
  >({
    queryKey: getFinVoiceCollectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fin_voice
        .collect(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFinVoiceCollectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.collect>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoiceCollectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.collect>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFinVoiceCollectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFinVoiceCollectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.collect>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoiceCollectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.collect>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFinVoiceCollectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFinVoiceExternalIdExternalIdQueryKey(
  params: Parameters<typeof client.fin_voice.external_id>[0],
) {
  return ['fin_voice', '/fin_voice/external_id/{external_id}', params] as const
}

export function getFinVoiceExternalIdExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.external_id>[0],
  options?: Parameters<ReturnType<typeof client.fin_voice.external_id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinVoiceExternalIdExternalIdQueryKey>
  >({
    queryKey: getFinVoiceExternalIdExternalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fin_voice
        .external_id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFinVoiceExternalIdExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.external_id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoiceExternalIdExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.external_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinVoiceExternalIdExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinVoiceExternalIdExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.external_id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoiceExternalIdExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.external_id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinVoiceExternalIdExternalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFinVoicePhoneNumberPhoneNumberQueryKey(
  params: Parameters<typeof client.fin_voice.phone_number>[0],
) {
  return ['fin_voice', '/fin_voice/phone_number/{phone_number}', params] as const
}

export function getFinVoicePhoneNumberPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.phone_number>[0],
  options?: Parameters<ReturnType<typeof client.fin_voice.phone_number>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinVoicePhoneNumberPhoneNumberQueryKey>
  >({
    queryKey: getFinVoicePhoneNumberPhoneNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fin_voice
        .phone_number(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFinVoicePhoneNumberPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.phone_number>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoicePhoneNumberPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.phone_number>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinVoicePhoneNumberPhoneNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinVoicePhoneNumberPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.phone_number>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoicePhoneNumberPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.phone_number>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinVoicePhoneNumberPhoneNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFinVoiceConversationConversationIdQueryKey(
  params: Parameters<typeof client.fin_voice.conversation>[0],
) {
  return ['fin_voice', '/fin_voice/conversation/{conversation_id}', params] as const
}

export function getFinVoiceConversationConversationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.conversation>[0],
  options?: Parameters<ReturnType<typeof client.fin_voice.conversation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinVoiceConversationConversationIdQueryKey>
  >({
    queryKey: getFinVoiceConversationConversationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fin_voice
        .conversation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFinVoiceConversationConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.conversation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoiceConversationConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.conversation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinVoiceConversationConversationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinVoiceConversationConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fin_voice.conversation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinVoiceConversationConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.conversation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinVoiceConversationConversationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportWorkflowsIdQueryKey(
  params: Parameters<typeof client.export.workflows>[0],
) {
  return ['export', '/export/workflows/{id}', params] as const
}

export function getExportWorkflowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.workflows>[0],
  options?: Parameters<ReturnType<typeof client.export.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportWorkflowsIdQueryKey>
  >({
    queryKey: getExportWorkflowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportWorkflowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportWorkflowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportWorkflowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportWorkflowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
