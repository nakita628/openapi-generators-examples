import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMacrosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.macros>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMacrosIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.macros>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMacrosIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMacros<
  TData = Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macros.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMacrosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macros.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMacrosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAdminsAdminIdAway<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['away']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminsAdminIdAwayMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAdminsActivityLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.activity_logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminsActivityLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminsActivityLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAdminsActivityLogsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_logs.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminsActivityLogsSearchMutationOptions<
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

export function createAdminsActivityLogEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminsActivityLogEventTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_log_event_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminsActivityLogEventTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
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
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  params2: () => Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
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
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  params2: () => Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPutOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationOptions<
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

export function createDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId<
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
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  params2: () => Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdMutationOptions<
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

export function createOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions<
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
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions<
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
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsMutationOptions<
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

export function createOfficeHoursSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficeHoursSchedulesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.office_hours_schedules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficeHoursSchedulesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutOfficeHoursSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOfficeHoursSchedulesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOfficeHoursSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.office_hours_schedules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOfficeHoursSchedulesIdMutationOptions<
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

export function createOfficeHoursSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficeHoursSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.office_hours_schedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOfficeHoursSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOfficeHoursSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.office_hours_schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOfficeHoursSchedulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAdminsAdminId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminsAdminIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admins>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminsAdminIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteAdminsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.admins.remove.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admins.remove.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.admins.remove.delete>[0]
            options: Parameters<typeof client.admins.remove.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminsRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAiContentImportSources<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.content_import_sources.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiContentImportSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.content_import_sources.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiContentImportSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAiContentImportSources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ai.content_import_sources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiContentImportSourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAiContentImportSourcesSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ai.content_import_sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiContentImportSourcesSourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAiContentImportSourcesSourceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAiContentImportSourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.content_import_sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAiContentImportSourcesSourceIdMutationOptions<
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

export function createDeleteAiContentImportSourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.content_import_sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiContentImportSourcesSourceIdMutationOptions<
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

export function createAiExternalPages<
  TData = Extract<
    Awaited<ReturnType<typeof client.ai.external_pages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ai.external_pages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiExternalPagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.external_pages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAiExternalPagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAiExternalPages<
  TError = Exclude<Awaited<ReturnType<typeof client.ai.external_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ai.external_pages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ai.external_pages.post>[0]
            options?: Parameters<typeof client.ai.external_pages.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiExternalPagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAiExternalPagesPageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ai.external_pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAiExternalPagesPageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ai.external_pages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAiExternalPagesPageIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAiExternalPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.external_pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAiExternalPagesPageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAiExternalPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.external_pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiExternalPagesPageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAiExternalPagesExternalPageIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.external_pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAiExternalPagesExternalPageIdTagsMutationOptions<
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

export function createDeleteAiExternalPagesExternalPageIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ai.external_pages>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ai.external_pages>[0],
  params2: () => Parameters<ReturnType<typeof client.ai.external_pages>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAiExternalPagesExternalPageIdTagsIdMutationOptions<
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

export function createArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.articles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.articles.post>[0]
            options?: Parameters<typeof client.articles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostArticlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticlesArticleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutArticlesArticleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutArticlesArticleIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteArticlesArticleIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createArticlesIdDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesIdDraftQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['draft']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticlesIdDraftQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutArticlesIdDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutArticlesIdDraftMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostArticlesIdDraftPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostArticlesIdDraftPublishMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostArticlesArticleIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostArticlesArticleIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteArticlesArticleIdTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.articles>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.articles>['tags']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.articles>['tags']>['delete']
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
    const mutationDefaults = getDeleteArticlesArticleIdTagsIdMutationOptions<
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

export function createArticlesArticleIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createArticlesArticleIdVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.articles>[0],
  params2: () => Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesArticleIdVersionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticlesArticleIdVersionsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createArticlesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getArticlesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticlesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAwayStatusReasons<
  TData = Extract<
    Awaited<ReturnType<typeof client.away_status_reasons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.away_status_reasons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.away_status_reasons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAwayStatusReasonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.away_status_reasons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAwayStatusReasonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAudiencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudiencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.audiences.post>[0]
            options?: Parameters<typeof client.audiences.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAudiencesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.audiences>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAudiencesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudiencesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutAudiencesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.audiences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAudiencesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAudiencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.audiences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAudiencesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostExportReportingDataEnqueue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.enqueue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExportReportingDataEnqueueMutationOptions<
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

export function createExportReportingDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.reporting_data>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportReportingDataJobIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.reporting_data>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportReportingDataJobIdentifierQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createExportReportingDataGetDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportReportingDataGetDatasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.reporting_data.get_datasets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportReportingDataGetDatasetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDownloadReportingDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.download.reporting_data>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDownloadReportingDataJobIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.download.reporting_data>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDownloadReportingDataJobIdentifierQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostFinStart<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.start.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.start.post>[0]
            options?: Parameters<typeof client.fin.start.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFinReply<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.reply.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.reply.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.reply.post>[0]
            options?: Parameters<typeof client.fin.reply.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinReplyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFinCsat<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.csat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.csat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.csat.post>[0]
            options?: Parameters<typeof client.fin.csat.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinCsatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFinCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.capabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fin.capabilities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fin.capabilities.post>[0]
            options?: Parameters<typeof client.fin.capabilities.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinCapabilitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFinAsk<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.ask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.ask.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.ask.post>[0]
            options?: Parameters<typeof client.fin.ask.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinAskMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFinProceduresProcedureIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin.procedures>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fin.procedures>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinProceduresProcedureIdRunMutationOptions<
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

export function createPostFinEscalate<
  TError = Exclude<Awaited<ReturnType<typeof client.fin.escalate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.escalate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.escalate.post>[0]
            options?: Parameters<typeof client.fin.escalate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinEscalateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createHelpCenterHelpCentersHelpCenterIdRedirects<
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
  params: () => Parameters<typeof client.help_center.help_centers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHelpCenterHelpCentersHelpCenterIdRedirectsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostHelpCenterHelpCentersHelpCenterIdRedirects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.help_center.help_centers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHelpCenterHelpCentersHelpCenterIdRedirectsMutationOptions<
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

export function createHelpCenterHelpCentersHelpCenterIdRedirectsId<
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
  params: () => Parameters<typeof client.help_center.help_centers>[0],
  params2: () => Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteHelpCenterHelpCentersHelpCenterIdRedirectsId<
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
  params: () => Parameters<typeof client.help_center.help_centers>[0],
  params2: () => Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.help_center.help_centers>['redirects']
                >['delete']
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteHelpCenterHelpCentersHelpCenterIdRedirectsIdMutationOptions<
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

export function createHelpCenterCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.help_center.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHelpCenterCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHelpCenterCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostHelpCenterCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHelpCenterCollectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createHelpCenterCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.help_center.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHelpCenterCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHelpCenterCollectionsCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutHelpCenterCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.help_center.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutHelpCenterCollectionsCollectionIdMutationOptions<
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

export function createDeleteHelpCenterCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.help_center.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteHelpCenterCollectionsCollectionIdMutationOptions<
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

export function createHelpCenterHelpCentersHelpCenterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.help_center.help_centers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.help_center.help_centers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHelpCenterHelpCentersHelpCenterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createHelpCenterHelpCenters<
  TData = Extract<
    Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help_center.help_centers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHelpCenterHelpCentersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.help_centers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHelpCenterHelpCentersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createInternalArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInternalArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInternalArticlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostInternalArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.internal_articles.post>[0]
            options?: Parameters<typeof client.internal_articles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternalArticlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createInternalArticlesInternalArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.internal_articles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInternalArticlesInternalArticleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.internal_articles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInternalArticlesInternalArticleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutInternalArticlesInternalArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.internal_articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInternalArticlesInternalArticleIdMutationOptions<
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

export function createDeleteInternalArticlesInternalArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.internal_articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInternalArticlesInternalArticleIdMutationOptions<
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

export function createPostInternalArticlesInternalArticleIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.internal_articles>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.internal_articles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternalArticlesInternalArticleIdTagsMutationOptions<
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

export function createDeleteInternalArticlesInternalArticleIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.internal_articles>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.internal_articles>[0],
  params2: () => Parameters<ReturnType<typeof client.internal_articles>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInternalArticlesInternalArticleIdTagsIdMutationOptions<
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

export function createInternalArticlesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal_articles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal_articles.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInternalArticlesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInternalArticlesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutFoldersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFoldersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIpAllowlist<
  TData = Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpAllowlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_allowlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpAllowlistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutIpAllowlist<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ip_allowlist.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ip_allowlist.put>[0]
            options?: Parameters<typeof client.ip_allowlist.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIpAllowlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.companies.post>[0]
            options?: Parameters<typeof client.companies.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompaniesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutCompaniesCompanyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCompaniesCompanyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCompaniesCompanyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCompaniesCompanyIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompaniesCompanyIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdContactsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdContactsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCompaniesCompanyIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['segments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdSegmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCompaniesCompanyIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesCompanyIdNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCompaniesCompanyIdNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostCompaniesCompanyIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompaniesCompanyIdNotesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostCompaniesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.companies.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.companies.search.post>[0]
            options?: Parameters<typeof client.companies.search.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompaniesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostCompaniesList<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.companies.list.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.companies.list.post>[0]
            options?: Parameters<typeof client.companies.list.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompaniesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCompaniesScroll<
  TData = Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.scroll.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCompaniesScrollQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.scroll.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCompaniesScrollQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createContactsContactIdCompanies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsContactIdCompaniesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIdCompaniesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostContactsContactIdCompanies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdCompaniesMutationOptions<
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

export function createDeleteContactsContactIdCompaniesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['companies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.contacts>['companies']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContactsContactIdCompaniesCompanyIdMutationOptions<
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

export function createContactsContactIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsContactIdNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIdNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostContactsContactIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdNotesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContactsContactIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsContactIdSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIdSegmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createContactsContactIdSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsContactIdSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIdSubscriptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostContactsContactIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdSubscriptionsMutationOptions<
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

export function createDeleteContactsContactIdSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['subscriptions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.contacts>['subscriptions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContactsContactIdSubscriptionsSubscriptionIdMutationOptions<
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

export function createContactsContactIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsContactIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsContactIdTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostContactsContactIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteContactsContactIdTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.contacts>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts>['tags']>['delete']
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
    const mutationDefaults = getDeleteContactsContactIdTagsTagIdMutationOptions<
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

export function createContactsDeleted<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.deleted.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContactsDeletedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.deleted.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsDeletedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsContactIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsContactIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutContactsContactId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactsContactIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContactsContactIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostContactsMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.merge.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.merge.post>[0]
            options?: Parameters<typeof client.contacts.merge.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsMergeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostContactsMergePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.merge.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsMergePreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostContactsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.search.post>[0]
            options?: Parameters<typeof client.contacts.search.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContactsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.activities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContactsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.post>[0]
            options?: Parameters<typeof client.contacts.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContactsFindByExternalIdExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts.find_by_external_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsFindByExternalIdExternalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsFindByExternalIdExternalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostContactsContactIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdArchiveMutationOptions<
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

export function createPostContactsContactIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdUnarchiveMutationOptions<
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

export function createContactsIdBanners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsIdBannersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['banners']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsIdBannersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostContactsIdBannersViewIdDismiss<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  params2: () => Parameters<ReturnType<typeof client.contacts>['banners']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.contacts>['banners']>['dismiss']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsIdBannersViewIdDismissMutationOptions<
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

export function createPostContactsContactIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsContactIdBlockMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContactsIdMergeHistories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsIdMergeHistoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsIdMergeHistoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutContactsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.bulk.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.bulk.put>[0]
            options?: Parameters<typeof client.contacts.bulk.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContactsBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostContactsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.bulk.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.bulk.post>[0]
            options?: Parameters<typeof client.contacts.bulk.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostContactsBulkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.bulk.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactsBulkDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContactsBulkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts.bulk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContactsBulkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.bulk>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsBulkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostContentBulkActions<
  TError = Exclude<Awaited<ReturnType<typeof client.content.bulk_actions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContentBulkActionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContentSearch<
  TData = Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContentSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContentSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createContentSnippets<
  TData = Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContentSnippetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_snippets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContentSnippetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostContentSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.content_snippets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.content_snippets.post>[0]
            options?: Parameters<typeof client.content_snippets.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContentSnippetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createContentSnippetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.content_snippets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContentSnippetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content_snippets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContentSnippetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutContentSnippetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.content_snippets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutContentSnippetsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteContentSnippetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.content_snippets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContentSnippetsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostContentSnippetsContentSnippetIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.content_snippets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.content_snippets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContentSnippetsContentSnippetIdTagsMutationOptions<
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

export function createDeleteContentSnippetsContentSnippetIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.content_snippets>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.content_snippets>[0],
  params2: () => Parameters<ReturnType<typeof client.content_snippets>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteContentSnippetsContentSnippetIdTagsIdMutationOptions<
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

export function createDynamicContents<
  TData = Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDynamicContentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dynamic_contents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDynamicContentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDynamicContents<
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dynamic_contents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dynamic_contents.post>[0]
            options?: Parameters<typeof client.dynamic_contents.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDynamicContentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDynamicContentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.dynamic_contents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDynamicContentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dynamic_contents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDynamicContentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutDynamicContentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dynamic_contents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDynamicContentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteDynamicContentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dynamic_contents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDynamicContentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostConversationsConversationIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConversationIdTagsMutationOptions<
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

export function createDeleteConversationsConversationIdTagsTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.conversations>['tags']>['delete']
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
    const mutationDefaults = getDeleteConversationsConversationIdTagsTagIdMutationOptions<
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

export function createConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conversations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.post>[0]
            options?: Parameters<typeof client.conversations.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createConversationsConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsConversationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsConversationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsConversationIdMutationOptions<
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

export function createDeleteConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConversationIdMutationOptions<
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

export function createPostConversationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostConversationsConversationIdReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConversationIdReplyMutationOptions<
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

export function createPostConversationsConversationIdParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['parts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConversationIdPartsMutationOptions<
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

export function createPostConversationsConversationIdCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['customers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConversationIdCustomersMutationOptions<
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

export function createDeleteConversationsConversationIdCustomersContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations>['customers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations>['customers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsConversationIdCustomersContactIdMutationOptions<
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

export function createConversationsIdHandlingEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsIdHandlingEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['handling_events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsIdHandlingEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createConversationsIdHitlEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsIdHitlEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['hitl_events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsIdHitlEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createConversationsIdSideConversations<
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
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsIdSideConversationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsIdSideConversationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostConversationsConversationIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConversationIdRatingMutationOptions<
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

export function createPostConversationsRedact<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.redact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsRedactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostConversationsIdMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsIdMergeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostConversationsConversationIdConvert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['convert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsConversationIdConvertMutationOptions<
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

export function createConversationsDeleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.deleted.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.deleted.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsDeletedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.deleted.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsDeletedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostConversationsStreamToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.stream.token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsStreamTokenMutationOptions<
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

export function createDeleteConversationsStreamToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.stream.token.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsStreamTokenMutationOptions<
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

export function createConversationsAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.attributes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConversationsAttributesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostConversationsAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConversationsAttributesMutationOptions<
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

export function createConversationsAttributesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conversations.attributes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConversationsAttributesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.attributes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConversationsAttributesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutConversationsAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.attributes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsAttributesIdMutationOptions<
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

export function createDeleteConversationsAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.attributes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsAttributesIdMutationOptions<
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

export function createPostConversationsAttributesIdOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversations.attributes>['options']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.attributes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations.attributes>['options']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conversations.attributes>['options']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.attributes>['options']['post']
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
    const mutationDefaults = getPostConversationsAttributesIdOptionsMutationOptions<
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

export function createPutConversationsAttributesIdOptionsOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.conversations.attributes>['options']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conversations.attributes>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutConversationsAttributesIdOptionsOptionIdMutationOptions<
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

export function createDeleteConversationsAttributesIdOptionsOptionId<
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
  params: () => Parameters<typeof client.conversations.attributes>[0],
  params2: () => Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConversationsAttributesIdOptionsOptionIdMutationOptions<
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

export function createCustomObjectInstancesCustomObjectTypeIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.custom_object_instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomObjectInstancesCustomObjectTypeIdentifierQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostCustomObjectInstancesCustomObjectTypeIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_object_instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCustomObjectInstancesCustomObjectTypeIdentifierMutationOptions<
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

export function createDeleteCustomObjectInstancesCustomObjectTypeIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_object_instances>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteCustomObjectInstancesCustomObjectTypeIdentifierMutationOptions<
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

export function createCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId<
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
  params: () => Parameters<typeof client.custom_object_instances>[0],
  params2: () => Parameters<ReturnType<typeof client.custom_object_instances>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_object_instances>[0],
  params2: () => Parameters<ReturnType<typeof client.custom_object_instances>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdMutationOptions<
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

export function createDataAttributes<
  TData = Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDataAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_attributes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataAttributesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDataAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.data_attributes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.data_attributes.post>[0]
            options?: Parameters<typeof client.data_attributes.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataAttributesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutDataAttributesDataAttributeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_attributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data_attributes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDataAttributesDataAttributeIdMutationOptions<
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

export function createDataConnectors<
  TData = Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDataConnectorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_connectors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataConnectorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDataConnectors<
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.data_connectors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.data_connectors.post>[0]
            options?: Parameters<typeof client.data_connectors.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataConnectorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDataConnectorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.data_connectors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataConnectorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataConnectorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteDataConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data_connectors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDataConnectorsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchDataConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data_connectors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDataConnectorsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDataConnectorsDataConnectorIdExecutionResults<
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
  params: () => Parameters<typeof client.data_connectors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataConnectorsDataConnectorIdExecutionResultsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDataConnectorsDataConnectorIdExecutionResultsId<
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
  params: () => Parameters<typeof client.data_connectors>[0],
  params2: () => Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataConnectorsDataConnectorIdExecutionResultsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDataConnectorsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.data_connectors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataConnectorsIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataConnectorsIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataConnectorsIdVersionsVersionId<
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
  params: () => Parameters<typeof client.data_connectors>[0],
  params2: () => Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataConnectorsIdVersionsVersionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataConnectorsIdVersionsVersionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPatchDataConnectorsIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data_connectors>[0],
  params2: () => Parameters<ReturnType<typeof client.data_connectors>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDataConnectorsIdVersionsVersionIdMutationOptions<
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

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostEventsSummaries<
  TError = Exclude<Awaited<ReturnType<typeof client.events.summaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.events.summaries.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.events.summaries.post>[0]
            options?: Parameters<typeof client.events.summaries.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsSummariesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostExportContentData<
  TError = Exclude<Awaited<ReturnType<typeof client.export.content.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExportContentDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createExportContentDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.content.data>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportContentDataJobIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.content.data>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExportContentDataJobIdentifierQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostExportCancelJobIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.cancel>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.export.cancel>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExportCancelJobIdentifierMutationOptions<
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

export function createDownloadContentDataJobIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.download.content.data>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDownloadContentDataJobIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.download.content.data>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDownloadContentDataJobIdentifierQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createJobsStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jobs.status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsStatusJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs.status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsStatusJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMessagesWhatsappStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesWhatsappStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.whatsapp.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessagesWhatsappStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMessagesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessagesStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNewsNewsItems<
  TData = Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNewsNewsItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.news_items.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewsNewsItemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNewsNewsItems<
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.news.news_items.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.news.news_items.post>[0]
            options?: Parameters<typeof client.news.news_items.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNewsNewsItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNewsNewsItemsNewsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.news.news_items>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNewsNewsItemsNewsItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.news_items>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNewsNewsItemsNewsItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutNewsNewsItemsNewsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.news.news_items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNewsNewsItemsNewsItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteNewsNewsItemsNewsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.news_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.news.news_items>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNewsNewsItemsNewsItemIdMutationOptions<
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

export function createNewsNewsfeedsNewsfeedIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.news.newsfeeds>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNewsNewsfeedsNewsfeedIdItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNewsNewsfeedsNewsfeedIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNewsNewsfeeds<
  TData = Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.newsfeeds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNewsNewsfeedsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.newsfeeds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNewsNewsfeedsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNewsNewsfeedsNewsfeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.news.newsfeeds>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNewsNewsfeedsNewsfeedIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.news.newsfeeds>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNewsNewsfeedsNewsfeedIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.notes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotesNoteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotesNoteIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteNotesNoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotesNoteIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSegmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.segments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSegmentsSegmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSegmentsSegmentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSubscriptionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscription_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscription_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscription_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSubscriptionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscription_types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubscriptionTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscription_types>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPhoneCallRedirects<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_call_redirects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneCallRedirectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCalls<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCallsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calls.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCallsCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCallsCallIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallsCallIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCallsCallIdRecording<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCallsCallIdRecordingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['recording']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCallsCallIdRecordingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCallsIdTranscript<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCallsIdTranscriptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['transcript']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallsIdTranscriptQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostCallsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calls.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calls.search.post>[0]
            options?: Parameters<typeof client.calls.search.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTagsTagId<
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
          ReturnType<typeof getTagsTagIdQueryKey>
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
    return { ...getTagsTagIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteTagsTagId<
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
    const mutationDefaults = getDeleteTagsTagIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsTeamIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createTeamsTeamIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIdMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIdMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createTicketStates<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_states.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTicketStatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_states.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTicketStatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostTicketTypesTicketTypeIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ticket_types>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketTypesTicketTypeIdAttributesMutationOptions<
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

export function createPutTicketTypesTicketTypeIdAttributesAttributeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ticket_types>['attributes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ticket_types>[0],
  params2: () => Parameters<ReturnType<typeof client.ticket_types>['attributes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTicketTypesTicketTypeIdAttributesAttributeIdMutationOptions<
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

export function createTicketTypes<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTicketTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTicketTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostTicketTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ticket_types.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ticket_types.post>[0]
            options?: Parameters<typeof client.ticket_types.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTicketTypesTicketTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ticket_types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTicketTypesTicketTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ticket_types>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTicketTypesTicketTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutTicketTypesTicketTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ticket_types>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTicketTypesTicketTypeIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTicketsTicketIdReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketsTicketIdReplyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTicketsTicketIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketsTicketIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteTicketsTicketIdTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tickets>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  params2: () => Parameters<ReturnType<typeof client.tickets>['tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTicketsTicketIdTagsTagIdMutationOptions<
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

export function createPostTicketsTicketIdLinkedConversations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tickets>['linked_conversations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tickets>['linked_conversations']['post']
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
    const mutationDefaults = getPostTicketsTicketIdLinkedConversationsMutationOptions<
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

export function createDeleteTicketsTicketIdLinkedConversationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tickets>['linked_conversations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  params2: () => Parameters<ReturnType<typeof client.tickets>['linked_conversations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTicketsTicketIdLinkedConversationsIdMutationOptions<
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

export function createPostTickets<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tickets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tickets.post>[0]
            options?: Parameters<typeof client.tickets.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTicketsEnqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.enqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tickets.enqueue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tickets.enqueue.post>[0]
            options?: Parameters<typeof client.tickets.enqueue.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketsEnqueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTicketsTicketIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tickets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTicketsTicketIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutTicketsTicketId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTicketsTicketIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteTicketsTicketId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTicketsTicketIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTicketsTicketIdChangeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['change_type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tickets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketsTicketIdChangeTypeMutationOptions<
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

export function createPostTicketsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.tickets.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tickets.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tickets.search.post>[0]
            options?: Parameters<typeof client.tickets.search.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTicketsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createVisitors<
  TData = Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVisitorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.visitors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVisitorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutVisitors<
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.visitors.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.visitors.put>[0]
            options?: Parameters<typeof client.visitors.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutVisitorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostVisitorsConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.visitors.convert.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.visitors.convert.post>[0]
            options?: Parameters<typeof client.visitors.convert.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVisitorsConvertMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBrands<
  TData = Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brands.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBrandsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.brands.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBrandsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.brands>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBrandsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.brands>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBrandsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEmailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.emails>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEmailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmailsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostFinVoiceRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.fin_voice.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFinVoiceRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFinVoiceCollectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fin_voice.collect>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinVoiceCollectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.collect>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFinVoiceCollectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createFinVoiceExternalIdExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fin_voice.external_id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinVoiceExternalIdExternalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.external_id>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinVoiceExternalIdExternalIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFinVoicePhoneNumberPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fin_voice.phone_number>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinVoicePhoneNumberPhoneNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.phone_number>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinVoicePhoneNumberPhoneNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createFinVoiceConversationConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fin_voice.conversation>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinVoiceConversationConversationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.conversation>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinVoiceConversationConversationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createExportWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.export.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportWorkflowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.workflows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExportWorkflowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
